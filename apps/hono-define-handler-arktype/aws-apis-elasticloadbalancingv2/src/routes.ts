import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CertificateArnSchema = type('string')

export type CertificateArn = typeof CertificateArnSchema.infer

export const DefaultSchema = type('boolean')

export type Default = typeof DefaultSchema.infer

export const CertificateSchema = type({
  'CertificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the certificate.'),
  ),
  'IsDefault?': type(DefaultSchema).and(
    type('unknown').describe(
      'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
    ),
  ),
}).describe('Information about an SSL server certificate.')

export type Certificate = typeof CertificateSchema.infer

export const CertificateListSchema = type(CertificateSchema).array()

export type CertificateList = typeof CertificateListSchema.infer

export const AddListenerCertificatesOutputSchema = type({
  'Certificates?': type(CertificateListSchema).and(
    type('unknown').describe('Information about the certificates in the certificate list.'),
  ),
})

export type AddListenerCertificatesOutput = typeof AddListenerCertificatesOutputSchema.infer

export const ListenerNotFoundExceptionSchema = type('unknown')

export type ListenerNotFoundException = typeof ListenerNotFoundExceptionSchema.infer

export const TooManyCertificatesExceptionSchema = type('unknown')

export type TooManyCertificatesException = typeof TooManyCertificatesExceptionSchema.infer

export const CertificateNotFoundExceptionSchema = type('unknown')

export type CertificateNotFoundException = typeof CertificateNotFoundExceptionSchema.infer

export const AddTagsOutputSchema = type({})

export type AddTagsOutput = typeof AddTagsOutputSchema.infer

export const ResourceArnSchema = type('string')

export type ResourceArn = typeof ResourceArnSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  'Value?': type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe('Information about a tag.')

export type Tag = typeof TagSchema.infer

export const DuplicateTagKeysExceptionSchema = type('unknown')

export type DuplicateTagKeysException = typeof DuplicateTagKeysExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const LoadBalancerNotFoundExceptionSchema = type('unknown')

export type LoadBalancerNotFoundException = typeof LoadBalancerNotFoundExceptionSchema.infer

export const TargetGroupNotFoundExceptionSchema = type('unknown')

export type TargetGroupNotFoundException = typeof TargetGroupNotFoundExceptionSchema.infer

export const RuleNotFoundExceptionSchema = type('unknown')

export type RuleNotFoundException = typeof RuleNotFoundExceptionSchema.infer

export const ListenerArnSchema = type('string')

export type ListenerArn = typeof ListenerArnSchema.infer

export const LoadBalancerArnSchema = type('string')

export type LoadBalancerArn = typeof LoadBalancerArnSchema.infer

export const PortSchema = type('number.integer >= 1 & number.integer <= 65535')

export type Port = typeof PortSchema.infer

export const ProtocolEnumSchema = type(
  "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
)

export type ProtocolEnum = typeof ProtocolEnumSchema.infer

export const SslPolicyNameSchema = type('string')

export type SslPolicyName = typeof SslPolicyNameSchema.infer

export const ActionTypeEnumSchema = type(
  "'forward' | 'authenticate-oidc' | 'authenticate-cognito' | 'redirect' | 'fixed-response'",
)

export type ActionTypeEnum = typeof ActionTypeEnumSchema.infer

export const TargetGroupArnSchema = type('string')

export type TargetGroupArn = typeof TargetGroupArnSchema.infer

export const AuthenticateOidcActionIssuerSchema = type('string')

export type AuthenticateOidcActionIssuer = typeof AuthenticateOidcActionIssuerSchema.infer

export const AuthenticateOidcActionAuthorizationEndpointSchema = type('string')

export type AuthenticateOidcActionAuthorizationEndpoint =
  typeof AuthenticateOidcActionAuthorizationEndpointSchema.infer

export const AuthenticateOidcActionTokenEndpointSchema = type('string')

export type AuthenticateOidcActionTokenEndpoint =
  typeof AuthenticateOidcActionTokenEndpointSchema.infer

export const AuthenticateOidcActionUserInfoEndpointSchema = type('string')

export type AuthenticateOidcActionUserInfoEndpoint =
  typeof AuthenticateOidcActionUserInfoEndpointSchema.infer

export const AuthenticateOidcActionClientIdSchema = type('string')

export type AuthenticateOidcActionClientId = typeof AuthenticateOidcActionClientIdSchema.infer

export const AuthenticateOidcActionClientSecretSchema = type('string')

export type AuthenticateOidcActionClientSecret =
  typeof AuthenticateOidcActionClientSecretSchema.infer

export const AuthenticateOidcActionSessionCookieNameSchema = type('string')

export type AuthenticateOidcActionSessionCookieName =
  typeof AuthenticateOidcActionSessionCookieNameSchema.infer

export const AuthenticateOidcActionScopeSchema = type('string')

export type AuthenticateOidcActionScope = typeof AuthenticateOidcActionScopeSchema.infer

export const AuthenticateOidcActionSessionTimeoutSchema = type('number.integer')

export type AuthenticateOidcActionSessionTimeout =
  typeof AuthenticateOidcActionSessionTimeoutSchema.infer

export const AuthenticateOidcActionAuthenticationRequestParamValueSchema = type('string')

export type AuthenticateOidcActionAuthenticationRequestParamValue =
  typeof AuthenticateOidcActionAuthenticationRequestParamValueSchema.infer

export const AuthenticateOidcActionAuthenticationRequestExtraParamsSchema = type({
  '[string]': AuthenticateOidcActionAuthenticationRequestParamValueSchema,
})

export type AuthenticateOidcActionAuthenticationRequestExtraParams =
  typeof AuthenticateOidcActionAuthenticationRequestExtraParamsSchema.infer

export const AuthenticateOidcActionConditionalBehaviorEnumSchema = type(
  "'deny' | 'allow' | 'authenticate'",
)

export type AuthenticateOidcActionConditionalBehaviorEnum =
  typeof AuthenticateOidcActionConditionalBehaviorEnumSchema.infer

export const AuthenticateOidcActionUseExistingClientSecretSchema = type('boolean')

export type AuthenticateOidcActionUseExistingClientSecret =
  typeof AuthenticateOidcActionUseExistingClientSecretSchema.infer

export const AuthenticateOidcActionConfigSchema = type({
  Issuer: type(AuthenticateOidcActionIssuerSchema).and(
    type('unknown').describe(
      'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
    ),
  ),
  AuthorizationEndpoint: type(AuthenticateOidcActionAuthorizationEndpointSchema).and(
    type('unknown').describe(
      'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
    ),
  ),
  TokenEndpoint: type(AuthenticateOidcActionTokenEndpointSchema).and(
    type('unknown').describe(
      'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
    ),
  ),
  UserInfoEndpoint: type(AuthenticateOidcActionUserInfoEndpointSchema).and(
    type('unknown').describe(
      'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
    ),
  ),
  ClientId: type(AuthenticateOidcActionClientIdSchema).and(
    type('unknown').describe('The OAuth 2.0 client identifier.'),
  ),
  'ClientSecret?': type(AuthenticateOidcActionClientSecretSchema).and(
    type('unknown').describe(
      'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
    ),
  ),
  'SessionCookieName?': type(AuthenticateOidcActionSessionCookieNameSchema).and(
    type('unknown').describe(
      'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
    ),
  ),
  'Scope?': type(AuthenticateOidcActionScopeSchema).and(
    type('unknown').describe(
      '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
    ),
  ),
  'SessionTimeout?': type(AuthenticateOidcActionSessionTimeoutSchema).and(
    type('unknown').describe(
      'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
    ),
  ),
  'AuthenticationRequestExtraParams?': type(
    AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
  ).and(
    type('unknown').describe(
      'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
    ),
  ),
  'OnUnauthenticatedRequest?': type(AuthenticateOidcActionConditionalBehaviorEnumSchema).and(
    type('unknown').describe(
      '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
    ),
  ),
  'UseExistingClientSecret?': type(AuthenticateOidcActionUseExistingClientSecretSchema).and(
    type('unknown').describe(
      'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
    ),
  ),
}).describe(
  'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
)

export type AuthenticateOidcActionConfig = typeof AuthenticateOidcActionConfigSchema.infer

export const AuthenticateCognitoActionUserPoolArnSchema = type('string')

export type AuthenticateCognitoActionUserPoolArn =
  typeof AuthenticateCognitoActionUserPoolArnSchema.infer

export const AuthenticateCognitoActionUserPoolClientIdSchema = type('string')

export type AuthenticateCognitoActionUserPoolClientId =
  typeof AuthenticateCognitoActionUserPoolClientIdSchema.infer

export const AuthenticateCognitoActionUserPoolDomainSchema = type('string')

export type AuthenticateCognitoActionUserPoolDomain =
  typeof AuthenticateCognitoActionUserPoolDomainSchema.infer

export const AuthenticateCognitoActionSessionCookieNameSchema = type('string')

export type AuthenticateCognitoActionSessionCookieName =
  typeof AuthenticateCognitoActionSessionCookieNameSchema.infer

export const AuthenticateCognitoActionScopeSchema = type('string')

export type AuthenticateCognitoActionScope = typeof AuthenticateCognitoActionScopeSchema.infer

export const AuthenticateCognitoActionSessionTimeoutSchema = type('number.integer')

export type AuthenticateCognitoActionSessionTimeout =
  typeof AuthenticateCognitoActionSessionTimeoutSchema.infer

export const AuthenticateCognitoActionAuthenticationRequestParamValueSchema = type('string')

export type AuthenticateCognitoActionAuthenticationRequestParamValue =
  typeof AuthenticateCognitoActionAuthenticationRequestParamValueSchema.infer

export const AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema = type({
  '[string]': AuthenticateCognitoActionAuthenticationRequestParamValueSchema,
})

export type AuthenticateCognitoActionAuthenticationRequestExtraParams =
  typeof AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema.infer

export const AuthenticateCognitoActionConditionalBehaviorEnumSchema = type(
  "'deny' | 'allow' | 'authenticate'",
)

export type AuthenticateCognitoActionConditionalBehaviorEnum =
  typeof AuthenticateCognitoActionConditionalBehaviorEnumSchema.infer

export const AuthenticateCognitoActionConfigSchema = type({
  UserPoolArn: type(AuthenticateCognitoActionUserPoolArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Amazon Cognito user pool.'),
  ),
  UserPoolClientId: type(AuthenticateCognitoActionUserPoolClientIdSchema).and(
    type('unknown').describe('The ID of the Amazon Cognito user pool client.'),
  ),
  UserPoolDomain: type(AuthenticateCognitoActionUserPoolDomainSchema).and(
    type('unknown').describe(
      'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
    ),
  ),
  'SessionCookieName?': type(AuthenticateCognitoActionSessionCookieNameSchema).and(
    type('unknown').describe(
      'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
    ),
  ),
  'Scope?': type(AuthenticateCognitoActionScopeSchema).and(
    type('unknown').describe(
      '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
    ),
  ),
  'SessionTimeout?': type(AuthenticateCognitoActionSessionTimeoutSchema).and(
    type('unknown').describe(
      'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
    ),
  ),
  'AuthenticationRequestExtraParams?': type(
    AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
  ).and(
    type('unknown').describe(
      'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
    ),
  ),
  'OnUnauthenticatedRequest?': type(AuthenticateCognitoActionConditionalBehaviorEnumSchema).and(
    type('unknown').describe(
      '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
    ),
  ),
}).describe('Request parameters to use when integrating with Amazon Cognito to authenticate users.')

export type AuthenticateCognitoActionConfig = typeof AuthenticateCognitoActionConfigSchema.infer

export const ActionOrderSchema = type('number.integer >= 1 & number.integer <= 50000')

export type ActionOrder = typeof ActionOrderSchema.infer

export const RedirectActionProtocolSchema = type('string').and(/^(HTTPS?|#\{protocol\})$/)

export type RedirectActionProtocol = typeof RedirectActionProtocolSchema.infer

export const RedirectActionPortSchema = type('string')

export type RedirectActionPort = typeof RedirectActionPortSchema.infer

export const RedirectActionHostSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RedirectActionHost = typeof RedirectActionHostSchema.infer

export const RedirectActionPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RedirectActionPath = typeof RedirectActionPathSchema.infer

export const RedirectActionQuerySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RedirectActionQuery = typeof RedirectActionQuerySchema.infer

export const RedirectActionStatusCodeEnumSchema = type("'HTTP_301' | 'HTTP_302'")

export type RedirectActionStatusCodeEnum = typeof RedirectActionStatusCodeEnumSchema.infer

export const RedirectActionConfigSchema = type({
  'Protocol?': type(RedirectActionProtocolSchema).and(
    type('unknown').describe(
      'The protocol. You can specify HTTP, HTTPS, or #{protocol}. You can redirect HTTP to HTTP, HTTP to HTTPS, and HTTPS to HTTPS. You cannot redirect HTTPS to HTTP.',
    ),
  ),
  'Port?': type(RedirectActionPortSchema).and(
    type('unknown').describe('The port. You can specify a value from 1 to 65535 or #{port}.'),
  ),
  'Host?': type(RedirectActionHostSchema).and(
    type('unknown').describe(
      'The hostname. This component is not percent-encoded. The hostname can contain #{host}.',
    ),
  ),
  'Path?': type(RedirectActionPathSchema).and(
    type('unknown').describe(
      'The absolute path, starting with the leading "/". This component is not percent-encoded. The path can contain #{host}, #{path}, and #{port}.',
    ),
  ),
  'Query?': type(RedirectActionQuerySchema).and(
    type('unknown').describe(
      'The query parameters, URL-encoded when necessary, but not percent-encoded. Do not include the leading "?", as it is automatically added. You can specify any of the reserved keywords.',
    ),
  ),
  StatusCode: type(RedirectActionStatusCodeEnumSchema).and(
    type('unknown').describe(
      'The HTTP redirect code. The redirect is either permanent (HTTP 301) or temporary (HTTP 302).',
    ),
  ),
}).describe(
  '<p>Information about a redirect action.</p> <p>A URI consists of the following components: protocol://hostname:port/path?query. You must modify at least one of the following components to avoid a redirect loop: protocol, hostname, port, or path. Any components that you do not modify retain their original values.</p> <p>You can reuse URI components using the following reserved keywords:</p> <ul> <li> <p>#{protocol}</p> </li> <li> <p>#{host}</p> </li> <li> <p>#{port}</p> </li> <li> <p>#{path} (the leading "/" is removed)</p> </li> <li> <p>#{query}</p> </li> </ul> <p>For example, you can change the path to "/new/#{path}", the hostname to "example.#{host}", or the query to "#{query}&amp;value=xyz".</p>',
)

export type RedirectActionConfig = typeof RedirectActionConfigSchema.infer

export const FixedResponseActionMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FixedResponseActionMessage = typeof FixedResponseActionMessageSchema.infer

export const FixedResponseActionStatusCodeSchema = type('string').and(/^(2|4|5)\d\d$/)

export type FixedResponseActionStatusCode = typeof FixedResponseActionStatusCodeSchema.infer

export const FixedResponseActionContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type FixedResponseActionContentType = typeof FixedResponseActionContentTypeSchema.infer

export const FixedResponseActionConfigSchema = type({
  'MessageBody?': type(FixedResponseActionMessageSchema).and(
    type('unknown').describe('The message.'),
  ),
  StatusCode: type(FixedResponseActionStatusCodeSchema).and(
    type('unknown').describe('The HTTP response code (2XX, 4XX, or 5XX).'),
  ),
  'ContentType?': type(FixedResponseActionContentTypeSchema).and(
    type('unknown').describe(
      '<p>The content type.</p> <p>Valid Values: text/plain | text/css | text/html | application/javascript | application/json</p>',
    ),
  ),
}).describe('Information about an action that returns a custom HTTP response.')

export type FixedResponseActionConfig = typeof FixedResponseActionConfigSchema.infer

export const TargetGroupWeightSchema = type('number.integer')

export type TargetGroupWeight = typeof TargetGroupWeightSchema.infer

export const TargetGroupTupleSchema = type({
  'TargetGroupArn?': type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  'Weight?': type(TargetGroupWeightSchema).and(
    type('unknown').describe('The weight. The range is 0 to 999.'),
  ),
}).describe(
  'Information about how traffic will be distributed between multiple target groups in a forward rule.',
)

export type TargetGroupTuple = typeof TargetGroupTupleSchema.infer

export const TargetGroupListSchema = type(TargetGroupTupleSchema).array()

export type TargetGroupList = typeof TargetGroupListSchema.infer

export const TargetGroupStickinessEnabledSchema = type('boolean')

export type TargetGroupStickinessEnabled = typeof TargetGroupStickinessEnabledSchema.infer

export const TargetGroupStickinessDurationSecondsSchema = type('number.integer')

export type TargetGroupStickinessDurationSeconds =
  typeof TargetGroupStickinessDurationSecondsSchema.infer

export const TargetGroupStickinessConfigSchema = type({
  'Enabled?': type(TargetGroupStickinessEnabledSchema).and(
    type('unknown').describe('Indicates whether target group stickiness is enabled.'),
  ),
  'DurationSeconds?': type(TargetGroupStickinessDurationSecondsSchema).and(
    type('unknown').describe(
      'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
    ),
  ),
}).describe('Information about the target group stickiness for a rule.')

export type TargetGroupStickinessConfig = typeof TargetGroupStickinessConfigSchema.infer

export const ForwardActionConfigSchema = type({
  'TargetGroups?': type(TargetGroupListSchema).and(
    type('unknown').describe(
      'The target groups. For Network Load Balancers, you can specify a single target group.',
    ),
  ),
  'TargetGroupStickinessConfig?': type(TargetGroupStickinessConfigSchema).and(
    type('unknown').describe('The target group stickiness for the rule.'),
  ),
}).describe('Information about a forward action.')

export type ForwardActionConfig = typeof ForwardActionConfigSchema.infer

export const ActionSchema = type({
  Type: type(ActionTypeEnumSchema).and(type('unknown').describe('The type of action.')),
  'TargetGroupArn?': type(TargetGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
    ),
  ),
  'AuthenticateOidcConfig?': type(AuthenticateOidcActionConfigSchema).and(
    type('unknown').describe(
      '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
    ),
  ),
  'AuthenticateCognitoConfig?': type(AuthenticateCognitoActionConfigSchema).and(
    type('unknown').describe(
      '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
    ),
  ),
  'Order?': type(ActionOrderSchema).and(
    type('unknown').describe(
      'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
    ),
  ),
  'RedirectConfig?': type(RedirectActionConfigSchema).and(
    type('unknown').describe(
      '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
    ),
  ),
  'FixedResponseConfig?': type(FixedResponseActionConfigSchema).and(
    type('unknown').describe(
      '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
    ),
  ),
  'ForwardConfig?': type(ForwardActionConfigSchema).and(
    type('unknown').describe(
      'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
    ),
  ),
}).describe(
  '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
)

export type Action = typeof ActionSchema.infer

export const ActionsSchema = type(ActionSchema).array()

export type Actions = typeof ActionsSchema.infer

export const AlpnPolicyValueSchema = type('string')

export type AlpnPolicyValue = typeof AlpnPolicyValueSchema.infer

export const AlpnPolicyNameSchema = type(AlpnPolicyValueSchema).array()

export type AlpnPolicyName = typeof AlpnPolicyNameSchema.infer

export const ListenerSchema = type({
  'ListenerArn?': type(ListenerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
  'LoadBalancerArn?': type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  'Port?': type(PortSchema).and(
    type('unknown').describe('The port on which the load balancer is listening.'),
  ),
  'Protocol?': type(ProtocolEnumSchema).and(
    type('unknown').describe('The protocol for connections from clients to the load balancer.'),
  ),
  'Certificates?': type(CertificateListSchema).and(
    type('unknown').describe('[HTTPS or TLS listener] The default certificate for the listener.'),
  ),
  'SslPolicy?': type(SslPolicyNameSchema).and(
    type('unknown').describe(
      '[HTTPS or TLS listener] The security policy that defines which protocols and ciphers are supported.',
    ),
  ),
  'DefaultActions?': type(ActionsSchema).and(
    type('unknown').describe('The default actions for the listener.'),
  ),
  'AlpnPolicy?': type(AlpnPolicyNameSchema).and(
    type('unknown').describe(
      '[TLS listener] The name of the Application-Layer Protocol Negotiation (ALPN) policy.',
    ),
  ),
}).describe('Information about a listener.')

export type Listener = typeof ListenerSchema.infer

export const ListenersSchema = type(ListenerSchema).array()

export type Listeners = typeof ListenersSchema.infer

export const CreateListenerOutputSchema = type({
  'Listeners?': type(ListenersSchema).and(
    type('unknown').describe('Information about the listener.'),
  ),
})

export type CreateListenerOutput = typeof CreateListenerOutputSchema.infer

export const DuplicateListenerExceptionSchema = type('unknown')

export type DuplicateListenerException = typeof DuplicateListenerExceptionSchema.infer

export const TooManyListenersExceptionSchema = type('unknown')

export type TooManyListenersException = typeof TooManyListenersExceptionSchema.infer

export const TargetGroupAssociationLimitExceptionSchema = type('unknown')

export type TargetGroupAssociationLimitException =
  typeof TargetGroupAssociationLimitExceptionSchema.infer

export const InvalidConfigurationRequestExceptionSchema = type('unknown')

export type InvalidConfigurationRequestException =
  typeof InvalidConfigurationRequestExceptionSchema.infer

export const IncompatibleProtocolsExceptionSchema = type('unknown')

export type IncompatibleProtocolsException = typeof IncompatibleProtocolsExceptionSchema.infer

export const SSLPolicyNotFoundExceptionSchema = type('unknown')

export type SSLPolicyNotFoundException = typeof SSLPolicyNotFoundExceptionSchema.infer

export const UnsupportedProtocolExceptionSchema = type('unknown')

export type UnsupportedProtocolException = typeof UnsupportedProtocolExceptionSchema.infer

export const TooManyRegistrationsForTargetIdExceptionSchema = type('unknown')

export type TooManyRegistrationsForTargetIdException =
  typeof TooManyRegistrationsForTargetIdExceptionSchema.infer

export const TooManyTargetsExceptionSchema = type('unknown')

export type TooManyTargetsException = typeof TooManyTargetsExceptionSchema.infer

export const TooManyActionsExceptionSchema = type('unknown')

export type TooManyActionsException = typeof TooManyActionsExceptionSchema.infer

export const InvalidLoadBalancerActionExceptionSchema = type('unknown')

export type InvalidLoadBalancerActionException =
  typeof InvalidLoadBalancerActionExceptionSchema.infer

export const TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema = type('unknown')

export type TooManyUniqueTargetGroupsPerLoadBalancerException =
  typeof TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema.infer

export const ALPNPolicyNotSupportedExceptionSchema = type('unknown')

export type ALPNPolicyNotSupportedException = typeof ALPNPolicyNotSupportedExceptionSchema.infer

export const DNSNameSchema = type('string')

export type DNSName = typeof DNSNameSchema.infer

export const CanonicalHostedZoneIdSchema = type('string')

export type CanonicalHostedZoneId = typeof CanonicalHostedZoneIdSchema.infer

export const CreatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedTime = typeof CreatedTimeSchema.infer

export const LoadBalancerNameSchema = type('string')

export type LoadBalancerName = typeof LoadBalancerNameSchema.infer

export const LoadBalancerSchemeEnumSchema = type("'internet-facing' | 'internal'")

export type LoadBalancerSchemeEnum = typeof LoadBalancerSchemeEnumSchema.infer

export const VpcIdSchema = type('string')

export type VpcId = typeof VpcIdSchema.infer

export const LoadBalancerStateEnumSchema = type(
  "'active' | 'provisioning' | 'active_impaired' | 'failed'",
)

export type LoadBalancerStateEnum = typeof LoadBalancerStateEnumSchema.infer

export const StateReasonSchema = type('string')

export type StateReason = typeof StateReasonSchema.infer

export const LoadBalancerStateSchema = type({
  'Code?': type(LoadBalancerStateEnumSchema).and(
    type('unknown').describe(
      'The state code. The initial state of the load balancer is <code>provisioning</code>. After the load balancer is fully set up and ready to route traffic, its state is <code>active</code>. If load balancer is routing traffic but does not have the resources it needs to scale, its state is<code>active_impaired</code>. If the load balancer could not be set up, its state is <code>failed</code>.',
    ),
  ),
  'Reason?': type(StateReasonSchema).and(type('unknown').describe('A description of the state.')),
}).describe('Information about the state of the load balancer.')

export type LoadBalancerState = typeof LoadBalancerStateSchema.infer

export const LoadBalancerTypeEnumSchema = type("'application' | 'network' | 'gateway'")

export type LoadBalancerTypeEnum = typeof LoadBalancerTypeEnumSchema.infer

export const ZoneNameSchema = type('string')

export type ZoneName = typeof ZoneNameSchema.infer

export const SubnetIdSchema = type('string')

export type SubnetId = typeof SubnetIdSchema.infer

export const OutpostIdSchema = type('string')

export type OutpostId = typeof OutpostIdSchema.infer

export const IpAddressSchema = type('string')

export type IpAddress = typeof IpAddressSchema.infer

export const AllocationIdSchema = type('string')

export type AllocationId = typeof AllocationIdSchema.infer

export const PrivateIPv4AddressSchema = type('string')

export type PrivateIPv4Address = typeof PrivateIPv4AddressSchema.infer

export const IPv6AddressSchema = type('string')

export type IPv6Address = typeof IPv6AddressSchema.infer

export const LoadBalancerAddressSchema = type({
  'IpAddress?': type(IpAddressSchema).and(type('unknown').describe('The static IP address.')),
  'AllocationId?': type(AllocationIdSchema).and(
    type('unknown').describe(
      '[Network Load Balancers] The allocation ID of the Elastic IP address for an internal-facing load balancer.',
    ),
  ),
  'PrivateIPv4Address?': type(PrivateIPv4AddressSchema).and(
    type('unknown').describe(
      '[Network Load Balancers] The private IPv4 address for an internal load balancer.',
    ),
  ),
  'IPv6Address?': type(IPv6AddressSchema).and(
    type('unknown').describe('[Network Load Balancers] The IPv6 address.'),
  ),
}).describe('Information about a static IP address for a load balancer.')

export type LoadBalancerAddress = typeof LoadBalancerAddressSchema.infer

export const LoadBalancerAddressesSchema = type(LoadBalancerAddressSchema).array()

export type LoadBalancerAddresses = typeof LoadBalancerAddressesSchema.infer

export const AvailabilityZoneSchema = type({
  'ZoneName?': type(ZoneNameSchema).and(
    type('unknown').describe('The name of the Availability Zone.'),
  ),
  'SubnetId?': type(SubnetIdSchema).and(
    type('unknown').describe(
      'The ID of the subnet. You can specify one subnet per Availability Zone.',
    ),
  ),
  'OutpostId?': type(OutpostIdSchema).and(
    type('unknown').describe('[Application Load Balancers on Outposts] The ID of the Outpost.'),
  ),
  'LoadBalancerAddresses?': type(LoadBalancerAddressesSchema).and(
    type('unknown').describe(
      '[Network Load Balancers] If you need static IP addresses for your load balancer, you can specify one Elastic IP address per Availability Zone when you create an internal-facing load balancer. For internal load balancers, you can specify a private IP address from the IPv4 range of the subnet.',
    ),
  ),
}).describe('Information about an Availability Zone.')

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const AvailabilityZonesSchema = type(AvailabilityZoneSchema).array()

export type AvailabilityZones = typeof AvailabilityZonesSchema.infer

export const SecurityGroupIdSchema = type('string')

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupsSchema = type(SecurityGroupIdSchema).array()

export type SecurityGroups = typeof SecurityGroupsSchema.infer

export const IpAddressTypeSchema = type("'ipv4' | 'dualstack'")

export type IpAddressType = typeof IpAddressTypeSchema.infer

export const CustomerOwnedIpv4PoolSchema = type('string')
  .and(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type CustomerOwnedIpv4Pool = typeof CustomerOwnedIpv4PoolSchema.infer

export const LoadBalancerSchema = type({
  'LoadBalancerArn?': type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  'DNSName?': type(DNSNameSchema).and(
    type('unknown').describe('The public DNS name of the load balancer.'),
  ),
  'CanonicalHostedZoneId?': type(CanonicalHostedZoneIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Route 53 hosted zone associated with the load balancer.',
    ),
  ),
  'CreatedTime?': type(CreatedTimeSchema).and(
    type('unknown').describe('The date and time the load balancer was created.'),
  ),
  'LoadBalancerName?': type(LoadBalancerNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  'Scheme?': type(LoadBalancerSchemeEnumSchema).and(
    type('unknown').describe(
      '<p>The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes. Therefore, Internet-facing load balancers can route requests from clients over the internet.</p> <p>The nodes of an internal load balancer have only private IP addresses. The DNS name of an internal load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore, internal load balancers can route requests only from clients with access to the VPC for the load balancer.</p>',
    ),
  ),
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe('The ID of the VPC for the load balancer.'),
  ),
  'State?': type(LoadBalancerStateSchema).and(
    type('unknown').describe('The state of the load balancer.'),
  ),
  'Type?': type(LoadBalancerTypeEnumSchema).and(
    type('unknown').describe('The type of load balancer.'),
  ),
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe('The subnets for the load balancer.'),
  ),
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe('The IDs of the security groups for the load balancer.'),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      'The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses).',
    ),
  ),
  'CustomerOwnedIpv4Pool?': type(CustomerOwnedIpv4PoolSchema).and(
    type('unknown').describe(
      '[Application Load Balancers on Outposts] The ID of the customer-owned address pool.',
    ),
  ),
}).describe('Information about a load balancer.')

export type LoadBalancer = typeof LoadBalancerSchema.infer

export const LoadBalancersSchema = type(LoadBalancerSchema).array()

export type LoadBalancers = typeof LoadBalancersSchema.infer

export const CreateLoadBalancerOutputSchema = type({
  'LoadBalancers?': type(LoadBalancersSchema).and(
    type('unknown').describe('Information about the load balancer.'),
  ),
})

export type CreateLoadBalancerOutput = typeof CreateLoadBalancerOutputSchema.infer

export const SubnetMappingSchema = type({
  'SubnetId?': type(SubnetIdSchema).and(type('unknown').describe('The ID of the subnet.')),
  'AllocationId?': type(AllocationIdSchema).and(
    type('unknown').describe(
      '[Network Load Balancers] The allocation ID of the Elastic IP address for an internet-facing load balancer.',
    ),
  ),
  'PrivateIPv4Address?': type(PrivateIPv4AddressSchema).and(
    type('unknown').describe(
      '[Network Load Balancers] The private IPv4 address for an internal load balancer.',
    ),
  ),
  'IPv6Address?': type(IPv6AddressSchema).and(
    type('unknown').describe('[Network Load Balancers] The IPv6 address.'),
  ),
}).describe('Information about a subnet mapping.')

export type SubnetMapping = typeof SubnetMappingSchema.infer

export const DuplicateLoadBalancerNameExceptionSchema = type('unknown')

export type DuplicateLoadBalancerNameException =
  typeof DuplicateLoadBalancerNameExceptionSchema.infer

export const TooManyLoadBalancersExceptionSchema = type('unknown')

export type TooManyLoadBalancersException = typeof TooManyLoadBalancersExceptionSchema.infer

export const SubnetNotFoundExceptionSchema = type('unknown')

export type SubnetNotFoundException = typeof SubnetNotFoundExceptionSchema.infer

export const InvalidSubnetExceptionSchema = type('unknown')

export type InvalidSubnetException = typeof InvalidSubnetExceptionSchema.infer

export const InvalidSecurityGroupExceptionSchema = type('unknown')

export type InvalidSecurityGroupException = typeof InvalidSecurityGroupExceptionSchema.infer

export const InvalidSchemeExceptionSchema = type('unknown')

export type InvalidSchemeException = typeof InvalidSchemeExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const AllocationIdNotFoundExceptionSchema = type('unknown')

export type AllocationIdNotFoundException = typeof AllocationIdNotFoundExceptionSchema.infer

export const AvailabilityZoneNotSupportedExceptionSchema = type('unknown')

export type AvailabilityZoneNotSupportedException =
  typeof AvailabilityZoneNotSupportedExceptionSchema.infer

export const OperationNotPermittedExceptionSchema = type('unknown')

export type OperationNotPermittedException = typeof OperationNotPermittedExceptionSchema.infer

export const RuleArnSchema = type('string')

export type RuleArn = typeof RuleArnSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ConditionFieldNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type ConditionFieldName = typeof ConditionFieldNameSchema.infer

export const StringValueSchema = type('string')

export type StringValue = typeof StringValueSchema.infer

export const ListOfStringSchema = type(StringValueSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const HostHeaderConditionConfigSchema = type({
  'Values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
    ),
  ),
}).describe('Information about a host header condition.')

export type HostHeaderConditionConfig = typeof HostHeaderConditionConfigSchema.infer

export const PathPatternConditionConfigSchema = type({
  'Values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
    ),
  ),
}).describe('Information about a path pattern condition.')

export type PathPatternConditionConfig = typeof PathPatternConditionConfigSchema.infer

export const HttpHeaderConditionNameSchema = type('string')

export type HttpHeaderConditionName = typeof HttpHeaderConditionNameSchema.infer

export const HttpHeaderConditionConfigSchema = type({
  'HttpHeaderName?': type(HttpHeaderConditionNameSchema).and(
    type('unknown').describe(
      "<p>The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.</p> <p>You can't use an HTTP header condition to specify the host header. Use <a>HostHeaderConditionConfig</a> to specify a host header condition.</p>",
    ),
  ),
  'Values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The strings to compare against the value of the HTTP header. The maximum size of each string is 128 characters. The comparison strings are case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If the same header appears multiple times in the request, we search them in order until a match is found.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the value of the HTTP header. To require that all of the strings are a match, create one condition per string.</p>',
    ),
  ),
}).describe(
  '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
)

export type HttpHeaderConditionConfig = typeof HttpHeaderConditionConfigSchema.infer

export const QueryStringKeyValuePairSchema = type({
  'Key?': type(StringValueSchema).and(type('unknown').describe('The key. You can omit the key.')),
  'Value?': type(StringValueSchema).and(type('unknown').describe('The value.')),
}).describe('Information about a key/value pair.')

export type QueryStringKeyValuePair = typeof QueryStringKeyValuePairSchema.infer

export const QueryStringKeyValuePairListSchema = type(QueryStringKeyValuePairSchema).array()

export type QueryStringKeyValuePairList = typeof QueryStringKeyValuePairListSchema.infer

export const QueryStringConditionConfigSchema = type({
  'Values?': type(QueryStringKeyValuePairListSchema).and(
    type('unknown').describe(
      "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
    ),
  ),
}).describe(
  "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
)

export type QueryStringConditionConfig = typeof QueryStringConditionConfigSchema.infer

export const HttpRequestMethodConditionConfigSchema = type({
  'Values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
    ),
  ),
}).describe(
  '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
)

export type HttpRequestMethodConditionConfig = typeof HttpRequestMethodConditionConfigSchema.infer

export const SourceIpConditionConfigSchema = type({
  'Values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
    ),
  ),
}).describe(
  '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
)

export type SourceIpConditionConfig = typeof SourceIpConditionConfigSchema.infer

export const RuleConditionSchema = type({
  'Field?': type(ConditionFieldNameSchema).and(
    type('unknown').describe(
      '<p>The field in the HTTP request. The following are the possible values:</p> <ul> <li> <p> <code>http-header</code> </p> </li> <li> <p> <code>http-request-method</code> </p> </li> <li> <p> <code>host-header</code> </p> </li> <li> <p> <code>path-pattern</code> </p> </li> <li> <p> <code>query-string</code> </p> </li> <li> <p> <code>source-ip</code> </p> </li> </ul>',
    ),
  ),
  'Values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The condition value. Specify only when <code>Field</code> is <code>host-header</code> or <code>path-pattern</code>. Alternatively, to specify multiple host names or multiple path patterns, use <code>HostHeaderConfig</code> or <code>PathPatternConfig</code>.</p> <p>If <code>Field</code> is <code>host-header</code> and you are not using <code>HostHeaderConfig</code>, you can specify a single host name (for example, my.example.com) in <code>Values</code>. A host name is case insensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>- .</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul> <p>If <code>Field</code> is <code>path-pattern</code> and you are not using <code>PathPatternConfig</code>, you can specify a single path pattern (for example, /img/*) in <code>Values</code>. A path pattern is case-sensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>_ - . $ / ~ " \' @ : +</p> </li> <li> <p>&amp; (using &amp;amp;)</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul>',
    ),
  ),
  'HostHeaderConfig?': type(HostHeaderConditionConfigSchema).and(
    type('unknown').describe(
      'Information for a host header condition. Specify only when <code>Field</code> is <code>host-header</code>.',
    ),
  ),
  'PathPatternConfig?': type(PathPatternConditionConfigSchema).and(
    type('unknown').describe(
      'Information for a path pattern condition. Specify only when <code>Field</code> is <code>path-pattern</code>.',
    ),
  ),
  'HttpHeaderConfig?': type(HttpHeaderConditionConfigSchema).and(
    type('unknown').describe(
      'Information for an HTTP header condition. Specify only when <code>Field</code> is <code>http-header</code>.',
    ),
  ),
  'QueryStringConfig?': type(QueryStringConditionConfigSchema).and(
    type('unknown').describe(
      'Information for a query string condition. Specify only when <code>Field</code> is <code>query-string</code>.',
    ),
  ),
  'HttpRequestMethodConfig?': type(HttpRequestMethodConditionConfigSchema).and(
    type('unknown').describe(
      'Information for an HTTP method condition. Specify only when <code>Field</code> is <code>http-request-method</code>.',
    ),
  ),
  'SourceIpConfig?': type(SourceIpConditionConfigSchema).and(
    type('unknown').describe(
      'Information for a source IP condition. Specify only when <code>Field</code> is <code>source-ip</code>.',
    ),
  ),
}).describe(
  '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
)

export type RuleCondition = typeof RuleConditionSchema.infer

export const RuleConditionListSchema = type(RuleConditionSchema).array()

export type RuleConditionList = typeof RuleConditionListSchema.infer

export const IsDefaultSchema = type('boolean')

export type IsDefault = typeof IsDefaultSchema.infer

export const RuleSchema = type({
  'RuleArn?': type(RuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
  'Priority?': type(StringSchema).and(type('unknown').describe('The priority.')),
  'Conditions?': type(RuleConditionListSchema).and(
    type('unknown').describe(
      'The conditions. Each rule can include zero or one of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>, and zero or more of the following conditions: <code>http-header</code> and <code>query-string</code>.',
    ),
  ),
  'Actions?': type(ActionsSchema).and(
    type('unknown').describe(
      'The actions. Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>redirect</code>, or <code>fixed-response</code>, and it must be the last action to be performed.',
    ),
  ),
  'IsDefault?': type(IsDefaultSchema).and(
    type('unknown').describe('Indicates whether this is the default rule.'),
  ),
}).describe('Information about a rule.')

export type Rule = typeof RuleSchema.infer

export const RulesSchema = type(RuleSchema).array()

export type Rules = typeof RulesSchema.infer

export const CreateRuleOutputSchema = type({
  'Rules?': type(RulesSchema).and(type('unknown').describe('Information about the rule.')),
})

export type CreateRuleOutput = typeof CreateRuleOutputSchema.infer

export const PriorityInUseExceptionSchema = type('unknown')

export type PriorityInUseException = typeof PriorityInUseExceptionSchema.infer

export const TooManyTargetGroupsExceptionSchema = type('unknown')

export type TooManyTargetGroupsException = typeof TooManyTargetGroupsExceptionSchema.infer

export const TooManyRulesExceptionSchema = type('unknown')

export type TooManyRulesException = typeof TooManyRulesExceptionSchema.infer

export const TargetGroupNameSchema = type('string')

export type TargetGroupName = typeof TargetGroupNameSchema.infer

export const HealthCheckPortSchema = type('string')

export type HealthCheckPort = typeof HealthCheckPortSchema.infer

export const HealthCheckEnabledSchema = type('boolean')

export type HealthCheckEnabled = typeof HealthCheckEnabledSchema.infer

export const HealthCheckIntervalSecondsSchema = type('number.integer >= 5 & number.integer <= 300')

export type HealthCheckIntervalSeconds = typeof HealthCheckIntervalSecondsSchema.infer

export const HealthCheckTimeoutSecondsSchema = type('number.integer >= 2 & number.integer <= 120')

export type HealthCheckTimeoutSeconds = typeof HealthCheckTimeoutSecondsSchema.infer

export const HealthCheckThresholdCountSchema = type('number.integer >= 2 & number.integer <= 10')

export type HealthCheckThresholdCount = typeof HealthCheckThresholdCountSchema.infer

export const PathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Path = typeof PathSchema.infer

export const HttpCodeSchema = type('string')

export type HttpCode = typeof HttpCodeSchema.infer

export const GrpcCodeSchema = type('string')

export type GrpcCode = typeof GrpcCodeSchema.infer

export const MatcherSchema = type({
  'HttpCode?': type(HttpCodeSchema).and(
    type('unknown').describe(
      '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
    ),
  ),
  'GrpcCode?': type(GrpcCodeSchema).and(
    type('unknown').describe(
      'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
    ),
  ),
}).describe(
  'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
)

export type Matcher = typeof MatcherSchema.infer

export const LoadBalancerArnsSchema = type(LoadBalancerArnSchema).array()

export type LoadBalancerArns = typeof LoadBalancerArnsSchema.infer

export const TargetTypeEnumSchema = type("'instance' | 'ip' | 'lambda' | 'alb'")

export type TargetTypeEnum = typeof TargetTypeEnumSchema.infer

export const ProtocolVersionSchema = type('string')

export type ProtocolVersion = typeof ProtocolVersionSchema.infer

export const TargetGroupIpAddressTypeEnumSchema = type("'ipv4' | 'ipv6'")

export type TargetGroupIpAddressTypeEnum = typeof TargetGroupIpAddressTypeEnumSchema.infer

export const TargetGroupSchema = type({
  'TargetGroupArn?': type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  'TargetGroupName?': type(TargetGroupNameSchema).and(
    type('unknown').describe('The name of the target group.'),
  ),
  'Protocol?': type(ProtocolEnumSchema).and(
    type('unknown').describe('The protocol to use for routing traffic to the targets.'),
  ),
  'Port?': type(PortSchema).and(
    type('unknown').describe(
      'The port on which the targets are listening. Not used if the target is a Lambda function.',
    ),
  ),
  'VpcId?': type(VpcIdSchema).and(type('unknown').describe('The ID of the VPC for the targets.')),
  'HealthCheckProtocol?': type(ProtocolEnumSchema).and(
    type('unknown').describe(
      'The protocol to use to connect with the target. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
    ),
  ),
  'HealthCheckPort?': type(HealthCheckPortSchema).and(
    type('unknown').describe('The port to use to connect with the target.'),
  ),
  'HealthCheckEnabled?': type(HealthCheckEnabledSchema).and(
    type('unknown').describe('Indicates whether health checks are enabled.'),
  ),
  'HealthCheckIntervalSeconds?': type(HealthCheckIntervalSecondsSchema).and(
    type('unknown').describe(
      'The approximate amount of time, in seconds, between health checks of an individual target.',
    ),
  ),
  'HealthCheckTimeoutSeconds?': type(HealthCheckTimeoutSecondsSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, during which no response means a failed health check.',
    ),
  ),
  'HealthyThresholdCount?': type(HealthCheckThresholdCountSchema).and(
    type('unknown').describe(
      'The number of consecutive health checks successes required before considering an unhealthy target healthy.',
    ),
  ),
  'UnhealthyThresholdCount?': type(HealthCheckThresholdCountSchema).and(
    type('unknown').describe(
      'The number of consecutive health check failures required before considering the target unhealthy.',
    ),
  ),
  'HealthCheckPath?': type(PathSchema).and(
    type('unknown').describe('The destination for health checks on the targets.'),
  ),
  'Matcher?': type(MatcherSchema).and(
    type('unknown').describe(
      'The HTTP or gRPC codes to use when checking for a successful response from a target.',
    ),
  ),
  'LoadBalancerArns?': type(LoadBalancerArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARN) of the load balancers that route traffic to this target group.',
    ),
  ),
  'TargetType?': type(TargetTypeEnumSchema).and(
    type('unknown').describe(
      'The type of target that you must specify when registering targets with this target group. The possible values are <code>instance</code> (register targets by instance ID), <code>ip</code> (register targets by IP address), <code>lambda</code> (register a single Lambda function as a target), or <code>alb</code> (register a single Application Load Balancer as a target).',
    ),
  ),
  'ProtocolVersion?': type(ProtocolVersionSchema).and(
    type('unknown').describe(
      '[HTTP/HTTPS protocol] The protocol version. The possible values are <code>GRPC</code>, <code>HTTP1</code>, and <code>HTTP2</code>.',
    ),
  ),
  'IpAddressType?': type(TargetGroupIpAddressTypeEnumSchema).and(
    type('unknown').describe(
      'The type of IP address used for this target group. The possible values are <code>ipv4</code> and <code>ipv6</code>. This is an optional parameter. If not specified, the IP address type defaults to <code>ipv4</code>.',
    ),
  ),
}).describe('Information about a target group.')

export type TargetGroup = typeof TargetGroupSchema.infer

export const TargetGroupsSchema = type(TargetGroupSchema).array()

export type TargetGroups = typeof TargetGroupsSchema.infer

export const CreateTargetGroupOutputSchema = type({
  'TargetGroups?': type(TargetGroupsSchema).and(
    type('unknown').describe('Information about the target group.'),
  ),
})

export type CreateTargetGroupOutput = typeof CreateTargetGroupOutputSchema.infer

export const DuplicateTargetGroupNameExceptionSchema = type('unknown')

export type DuplicateTargetGroupNameException = typeof DuplicateTargetGroupNameExceptionSchema.infer

export const DeleteListenerOutputSchema = type({})

export type DeleteListenerOutput = typeof DeleteListenerOutputSchema.infer

export const DeleteLoadBalancerOutputSchema = type({})

export type DeleteLoadBalancerOutput = typeof DeleteLoadBalancerOutputSchema.infer

export const DeleteRuleOutputSchema = type({})

export type DeleteRuleOutput = typeof DeleteRuleOutputSchema.infer

export const DeleteTargetGroupOutputSchema = type({})

export type DeleteTargetGroupOutput = typeof DeleteTargetGroupOutputSchema.infer

export const DeregisterTargetsOutputSchema = type({})

export type DeregisterTargetsOutput = typeof DeregisterTargetsOutputSchema.infer

export const TargetIdSchema = type('string')

export type TargetId = typeof TargetIdSchema.infer

export const TargetDescriptionSchema = type({
  Id: type(TargetIdSchema).and(
    type('unknown').describe(
      'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
    ),
  ),
  'Port?': type(PortSchema).and(
    type('unknown').describe(
      'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
    ),
  ),
  'AvailabilityZone?': type(ZoneNameSchema).and(
    type('unknown').describe(
      '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
    ),
  ),
}).describe('Information about a target.')

export type TargetDescription = typeof TargetDescriptionSchema.infer

export const InvalidTargetExceptionSchema = type('unknown')

export type InvalidTargetException = typeof InvalidTargetExceptionSchema.infer

export const NameSchema = type('string')

export type Name = typeof NameSchema.infer

export const MaxSchema = type('string')

export type Max = typeof MaxSchema.infer

export const LimitSchema = type({
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the limit. The possible values are:</p> <ul> <li> <p>application-load-balancers</p> </li> <li> <p>condition-values-per-alb-rule</p> </li> <li> <p>condition-wildcards-per-alb-rule</p> </li> <li> <p>gateway-load-balancers</p> </li> <li> <p>gateway-load-balancers-per-vpc</p> </li> <li> <p>geneve-target-groups</p> </li> <li> <p>listeners-per-application-load-balancer</p> </li> <li> <p>listeners-per-network-load-balancer</p> </li> <li> <p>network-load-balancers</p> </li> <li> <p>rules-per-application-load-balancer</p> </li> <li> <p>target-groups</p> </li> <li> <p>target-groups-per-action-on-application-load-balancer</p> </li> <li> <p>target-groups-per-action-on-network-load-balancer</p> </li> <li> <p>target-groups-per-application-load-balancer</p> </li> <li> <p>targets-per-application-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-gateway-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-network-load-balancer</p> </li> <li> <p>targets-per-network-load-balancer</p> </li> </ul>',
    ),
  ),
  'Max?': type(MaxSchema).and(type('unknown').describe('The maximum value of the limit.')),
}).describe(
  'Information about an Elastic Load Balancing resource limit for your Amazon Web Services account.',
)

export type Limit = typeof LimitSchema.infer

export const LimitsSchema = type(LimitSchema).array()

export type Limits = typeof LimitsSchema.infer

export const MarkerSchema = type('string')

export type Marker = typeof MarkerSchema.infer

export const DescribeAccountLimitsOutputSchema = type({
  'Limits?': type(LimitsSchema).and(type('unknown').describe('Information about the limits.')),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
    ),
  ),
})

export type DescribeAccountLimitsOutput = typeof DescribeAccountLimitsOutputSchema.infer

export const DescribeListenerCertificatesOutputSchema = type({
  'Certificates?': type(CertificateListSchema).and(
    type('unknown').describe('Information about the certificates.'),
  ),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
    ),
  ),
})

export type DescribeListenerCertificatesOutput =
  typeof DescribeListenerCertificatesOutputSchema.infer

export const DescribeListenersOutputSchema = type({
  'Listeners?': type(ListenersSchema).and(
    type('unknown').describe('Information about the listeners.'),
  ),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
    ),
  ),
})

export type DescribeListenersOutput = typeof DescribeListenersOutputSchema.infer

export const LoadBalancerAttributeKeySchema = type('string')
  .and(/^[a-zA-Z0-9._]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type LoadBalancerAttributeKey = typeof LoadBalancerAttributeKeySchema.infer

export const LoadBalancerAttributeValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type LoadBalancerAttributeValue = typeof LoadBalancerAttributeValueSchema.infer

export const LoadBalancerAttributeSchema = type({
  'Key?': type(LoadBalancerAttributeKeySchema).and(
    type('unknown').describe(
      '<p>The name of the attribute.</p> <p>The following attributes are supported by all load balancers:</p> <ul> <li> <p> <code>deletion_protection.enabled</code> - Indicates whether deletion protection is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>load_balancing.cross_zone.enabled</code> - Indicates whether cross-zone load balancing is enabled. The possible values are <code>true</code> and <code>false</code>. The default for Network Load Balancers and Gateway Load Balancers is <code>false</code>. The default for Application Load Balancers is <code>true</code>, and cannot be changed.</p> </li> </ul> <p>The following attributes are supported by both Application Load Balancers and Network Load Balancers:</p> <ul> <li> <p> <code>access_logs.s3.enabled</code> - Indicates whether access logs are enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>access_logs.s3.bucket</code> - The name of the S3 bucket for the access logs. This attribute is required if access logs are enabled. The bucket must exist in the same region as the load balancer and have a bucket policy that grants Elastic Load Balancing permissions to write to the bucket.</p> </li> <li> <p> <code>access_logs.s3.prefix</code> - The prefix for the location in the S3 bucket for the access logs.</p> </li> <li> <p> <code>ipv6.deny_all_igw_traffic</code> - Blocks internet gateway (IGW) access to the load balancer. It is set to <code>false</code> for internet-facing load balancers and <code>true</code> for internal load balancers, preventing unintended access to your internal load balancer through an internet gateway.</p> </li> </ul> <p>The following attributes are supported by only Application Load Balancers:</p> <ul> <li> <p> <code>idle_timeout.timeout_seconds</code> - The idle timeout value, in seconds. The valid range is 1-4000 seconds. The default is 60 seconds.</p> </li> <li> <p> <code>routing.http.desync_mitigation_mode</code> - Determines how the load balancer handles requests that might pose a security risk to your application. The possible values are <code>monitor</code>, <code>defensive</code>, and <code>strictest</code>. The default is <code>defensive</code>.</p> </li> <li> <p> <code>routing.http.drop_invalid_header_fields.enabled</code> - Indicates whether HTTP headers with invalid header fields are removed by the load balancer (<code>true</code>) or routed to targets (<code>false</code>). The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.preserve_host_header.enabled</code> - Indicates whether the Application Load Balancer should preserve the <code>Host</code> header in the HTTP request and send it to the target without any change. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.x_amzn_tls_version_and_cipher_suite.enabled</code> - Indicates whether the two headers (<code>x-amzn-tls-version</code> and <code>x-amzn-tls-cipher-suite</code>), which contain information about the negotiated TLS version and cipher suite, are added to the client request before sending it to the target. The <code>x-amzn-tls-version</code> header has information about the TLS protocol version negotiated with the client, and the <code>x-amzn-tls-cipher-suite</code> header has information about the cipher suite negotiated with the client. Both headers are in OpenSSL format. The possible values for the attribute are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.xff_client_port.enabled</code> - Indicates whether the <code>X-Forwarded-For</code> header should preserve the source port that the client used to connect to the load balancer. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.xff_header_processing.mode</code> - Enables you to modify, preserve, or remove the <code>X-Forwarded-For</code> header in the HTTP request before the Application Load Balancer sends the request to the target. The possible values are <code>append</code>, <code>preserve</code>, and <code>remove</code>. The default is <code>append</code>.</p> <ul> <li> <p>If the value is <code>append</code>, the Application Load Balancer adds the client IP address (of the last hop) to the <code>X-Forwarded-For</code> header in the HTTP request before it sends it to targets.</p> </li> <li> <p>If the value is <code>preserve</code> the Application Load Balancer preserves the <code>X-Forwarded-For</code> header in the HTTP request, and sends it to targets without any change.</p> </li> <li> <p>If the value is <code>remove</code>, the Application Load Balancer removes the <code>X-Forwarded-For</code> header in the HTTP request before it sends it to targets.</p> </li> </ul> </li> <li> <p> <code>routing.http2.enabled</code> - Indicates whether HTTP/2 is enabled. The possible values are <code>true</code> and <code>false</code>. The default is <code>true</code>. Elastic Load Balancing requires that message header names contain only alphanumeric characters and hyphens.</p> </li> <li> <p> <code>waf.fail_open.enabled</code> - Indicates whether to allow a WAF-enabled load balancer to route requests to targets if it is unable to forward the request to Amazon Web Services WAF. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> </ul>',
    ),
  ),
  'Value?': type(LoadBalancerAttributeValueSchema).and(
    type('unknown').describe('The value of the attribute.'),
  ),
}).describe('Information about a load balancer attribute.')

export type LoadBalancerAttribute = typeof LoadBalancerAttributeSchema.infer

export const LoadBalancerAttributesSchema = type(type(LoadBalancerAttributeSchema).array()).and(
  type('unknown[] <= 20'),
)

export type LoadBalancerAttributes = typeof LoadBalancerAttributesSchema.infer

export const DescribeLoadBalancerAttributesOutputSchema = type({
  'Attributes?': type(LoadBalancerAttributesSchema).and(
    type('unknown').describe('Information about the load balancer attributes.'),
  ),
})

export type DescribeLoadBalancerAttributesOutput =
  typeof DescribeLoadBalancerAttributesOutputSchema.infer

export const DescribeLoadBalancersOutputSchema = type({
  'LoadBalancers?': type(LoadBalancersSchema).and(
    type('unknown').describe('Information about the load balancers.'),
  ),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
    ),
  ),
})

export type DescribeLoadBalancersOutput = typeof DescribeLoadBalancersOutputSchema.infer

export const DescribeRulesOutputSchema = type({
  'Rules?': type(RulesSchema).and(type('unknown').describe('Information about the rules.')),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
    ),
  ),
})

export type DescribeRulesOutput = typeof DescribeRulesOutputSchema.infer

export const SslProtocolSchema = type('string')

export type SslProtocol = typeof SslProtocolSchema.infer

export const SslProtocolsSchema = type(SslProtocolSchema).array()

export type SslProtocols = typeof SslProtocolsSchema.infer

export const CipherNameSchema = type('string')

export type CipherName = typeof CipherNameSchema.infer

export const CipherPrioritySchema = type('number.integer')

export type CipherPriority = typeof CipherPrioritySchema.infer

export const CipherSchema = type({
  'Name?': type(CipherNameSchema).and(type('unknown').describe('The name of the cipher.')),
  'Priority?': type(CipherPrioritySchema).and(
    type('unknown').describe('The priority of the cipher.'),
  ),
}).describe('Information about a cipher used in a policy.')

export type Cipher = typeof CipherSchema.infer

export const CiphersSchema = type(CipherSchema).array()

export type Ciphers = typeof CiphersSchema.infer

export const SslPolicySchema = type({
  'SslProtocols?': type(SslProtocolsSchema).and(type('unknown').describe('The protocols.')),
  'Ciphers?': type(CiphersSchema).and(type('unknown').describe('The ciphers.')),
  'Name?': type(SslPolicyNameSchema).and(type('unknown').describe('The name of the policy.')),
  'SupportedLoadBalancerTypes?': type(ListOfStringSchema).and(
    type('unknown').describe(' The supported load balancers. '),
  ),
}).describe('Information about a policy used for SSL negotiation.')

export type SslPolicy = typeof SslPolicySchema.infer

export const SslPoliciesSchema = type(SslPolicySchema).array()

export type SslPolicies = typeof SslPoliciesSchema.infer

export const DescribeSSLPoliciesOutputSchema = type({
  'SslPolicies?': type(SslPoliciesSchema).and(
    type('unknown').describe('Information about the security policies.'),
  ),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
    ),
  ),
})

export type DescribeSSLPoliciesOutput = typeof DescribeSSLPoliciesOutputSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('unknown[] >= 1'))

export type TagList = typeof TagListSchema.infer

export const TagDescriptionSchema = type({
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('Information about the tags.')),
}).describe('The tags associated with a resource.')

export type TagDescription = typeof TagDescriptionSchema.infer

export const TagDescriptionsSchema = type(TagDescriptionSchema).array()

export type TagDescriptions = typeof TagDescriptionsSchema.infer

export const DescribeTagsOutputSchema = type({
  'TagDescriptions?': type(TagDescriptionsSchema).and(
    type('unknown').describe('Information about the tags.'),
  ),
})

export type DescribeTagsOutput = typeof DescribeTagsOutputSchema.infer

export const TargetGroupAttributeKeySchema = type('string')
  .and(/^[a-zA-Z0-9._]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TargetGroupAttributeKey = typeof TargetGroupAttributeKeySchema.infer

export const TargetGroupAttributeValueSchema = type('string')

export type TargetGroupAttributeValue = typeof TargetGroupAttributeValueSchema.infer

export const TargetGroupAttributeSchema = type({
  'Key?': type(TargetGroupAttributeKeySchema).and(
    type('unknown').describe(
      "<p>The name of the attribute.</p> <p>The following attributes are supported by all load balancers:</p> <ul> <li> <p> <code>deregistration_delay.timeout_seconds</code> - The amount of time, in seconds, for Elastic Load Balancing to wait before changing the state of a deregistering target from <code>draining</code> to <code>unused</code>. The range is 0-3600 seconds. The default value is 300 seconds. If the target is a Lambda function, this attribute is not supported.</p> </li> <li> <p> <code>stickiness.enabled</code> - Indicates whether target stickiness is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>stickiness.type</code> - Indicates the type of stickiness. The possible values are:</p> <ul> <li> <p> <code>lb_cookie</code> and <code>app_cookie</code> for Application Load Balancers.</p> </li> <li> <p> <code>source_ip</code> for Network Load Balancers.</p> </li> <li> <p> <code>source_ip_dest_ip</code> and <code>source_ip_dest_ip_proto</code> for Gateway Load Balancers.</p> </li> </ul> </li> </ul> <p>The following attributes are supported by Application Load Balancers and Network Load Balancers:</p> <ul> <li> <p> <code>load_balancing.cross_zone.enabled</code> - Indicates whether cross zone load balancing is enabled. The value is <code>true</code>, <code>false</code> or <code>use_load_balancer_configuration</code>. The default is <code>use_load_balancer_configuration</code>.</p> </li> <li> <p> <code>target_group_health.dns_failover.minimum_healthy_targets.count</code> - The minimum number of targets that must be healthy. If the number of healthy targets is below this value, mark the zone as unhealthy in DNS, so that traffic is routed only to healthy zones. The possible values are <code>off</code> or an integer from 1 to the maximum number of targets. The default is <code>off</code>.</p> </li> <li> <p> <code>target_group_health.dns_failover.minimum_healthy_targets.percentage</code> - The minimum percentage of targets that must be healthy. If the percentage of healthy targets is below this value, mark the zone as unhealthy in DNS, so that traffic is routed only to healthy zones. The possible values are <code>off</code> or an integer from 1 to 100. The default is <code>off</code>.</p> </li> <li> <p> <code>target_group_health.unhealthy_state_routing.minimum_healthy_targets.count</code> - The minimum number of targets that must be healthy. If the number of healthy targets is below this value, send traffic to all targets, including unhealthy targets. The possible values are 1 to the maximum number of targets. The default is 1.</p> </li> <li> <p> <code>target_group_health.unhealthy_state_routing.minimum_healthy_targets.percentage</code> - The minimum percentage of targets that must be healthy. If the percentage of healthy targets is below this value, send traffic to all targets, including unhealthy targets. The possible values are <code>off</code> or an integer from 1 to 100. The default is <code>off</code>.</p> </li> </ul> <p>The following attributes are supported only if the load balancer is an Application Load Balancer and the target is an instance or an IP address:</p> <ul> <li> <p> <code>load_balancing.algorithm.type</code> - The load balancing algorithm determines how the load balancer selects targets when routing requests. The value is <code>round_robin</code> or <code>least_outstanding_requests</code>. The default is <code>round_robin</code>.</p> </li> <li> <p> <code>slow_start.duration_seconds</code> - The time period, in seconds, during which a newly registered target receives an increasing share of the traffic to the target group. After this time period ends, the target receives its full share of traffic. The range is 30-900 seconds (15 minutes). The default is 0 seconds (disabled).</p> </li> <li> <p> <code>stickiness.app_cookie.cookie_name</code> - Indicates the name of the application-based cookie. Names that start with the following prefixes are not allowed: <code>AWSALB</code>, <code>AWSALBAPP</code>, and <code>AWSALBTG</code>; they're reserved for use by the load balancer.</p> </li> <li> <p> <code>stickiness.app_cookie.duration_seconds</code> - The time period, in seconds, during which requests from a client should be routed to the same target. After this time period expires, the application-based cookie is considered stale. The range is 1 second to 1 week (604800 seconds). The default value is 1 day (86400 seconds).</p> </li> <li> <p> <code>stickiness.lb_cookie.duration_seconds</code> - The time period, in seconds, during which requests from a client should be routed to the same target. After this time period expires, the load balancer-generated cookie is considered stale. The range is 1 second to 1 week (604800 seconds). The default value is 1 day (86400 seconds). </p> </li> </ul> <p>The following attribute is supported only if the load balancer is an Application Load Balancer and the target is a Lambda function:</p> <ul> <li> <p> <code>lambda.multi_value_headers.enabled</code> - Indicates whether the request and response headers that are exchanged between the load balancer and the Lambda function include arrays of values or strings. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>. If the value is <code>false</code> and the request contains a duplicate header field name or query parameter key, the load balancer uses the last value sent by the client.</p> </li> </ul> <p>The following attributes are supported only by Network Load Balancers:</p> <ul> <li> <p> <code>deregistration_delay.connection_termination.enabled</code> - Indicates whether the load balancer terminates connections at the end of the deregistration timeout. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>preserve_client_ip.enabled</code> - Indicates whether client IP preservation is enabled. The value is <code>true</code> or <code>false</code>. The default is disabled if the target group type is IP address and the target group protocol is TCP or TLS. Otherwise, the default is enabled. Client IP preservation cannot be disabled for UDP and TCP_UDP target groups.</p> </li> <li> <p> <code>proxy_protocol_v2.enabled</code> - Indicates whether Proxy Protocol version 2 is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>. </p> </li> </ul> <p>The following attributes are supported only by Gateway Load Balancers:</p> <ul> <li> <p> <code>target_failover.on_deregistration</code> - Indicates how the Gateway Load Balancer handles existing flows when a target is deregistered. The possible values are <code>rebalance</code> and <code>no_rebalance</code>. The default is <code>no_rebalance</code>. The two attributes (<code>target_failover.on_deregistration</code> and <code>target_failover.on_unhealthy</code>) can't be set independently. The value you set for both attributes must be the same. </p> </li> <li> <p> <code>target_failover.on_unhealthy</code> - Indicates how the Gateway Load Balancer handles existing flows when a target is unhealthy. The possible values are <code>rebalance</code> and <code>no_rebalance</code>. The default is <code>no_rebalance</code>. The two attributes (<code>target_failover.on_deregistration</code> and <code>target_failover.on_unhealthy</code>) cannot be set independently. The value you set for both attributes must be the same. </p> </li> </ul>",
    ),
  ),
  'Value?': type(TargetGroupAttributeValueSchema).and(
    type('unknown').describe('The value of the attribute.'),
  ),
}).describe('Information about a target group attribute.')

export type TargetGroupAttribute = typeof TargetGroupAttributeSchema.infer

export const TargetGroupAttributesSchema = type(TargetGroupAttributeSchema).array()

export type TargetGroupAttributes = typeof TargetGroupAttributesSchema.infer

export const DescribeTargetGroupAttributesOutputSchema = type({
  'Attributes?': type(TargetGroupAttributesSchema).and(
    type('unknown').describe('Information about the target group attributes'),
  ),
})

export type DescribeTargetGroupAttributesOutput =
  typeof DescribeTargetGroupAttributesOutputSchema.infer

export const DescribeTargetGroupsOutputSchema = type({
  'TargetGroups?': type(TargetGroupsSchema).and(
    type('unknown').describe('Information about the target groups.'),
  ),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
    ),
  ),
})

export type DescribeTargetGroupsOutput = typeof DescribeTargetGroupsOutputSchema.infer

export const TargetHealthStateEnumSchema = type(
  "'initial' | 'healthy' | 'unhealthy' | 'unused' | 'draining' | 'unavailable'",
)

export type TargetHealthStateEnum = typeof TargetHealthStateEnumSchema.infer

export const TargetHealthReasonEnumSchema = type(
  "'Elb.RegistrationInProgress' | 'Elb.InitialHealthChecking' | 'Target.ResponseCodeMismatch' | 'Target.Timeout' | 'Target.FailedHealthChecks' | 'Target.NotRegistered' | 'Target.NotInUse' | 'Target.DeregistrationInProgress' | 'Target.InvalidState' | 'Target.IpUnusable' | 'Target.HealthCheckDisabled' | 'Elb.InternalError'",
)

export type TargetHealthReasonEnum = typeof TargetHealthReasonEnumSchema.infer

export const DescriptionSchema = type('string')

export type Description = typeof DescriptionSchema.infer

export const TargetHealthSchema = type({
  'State?': type(TargetHealthStateEnumSchema).and(
    type('unknown').describe('The state of the target.'),
  ),
  'Reason?': type(TargetHealthReasonEnumSchema).and(
    type('unknown').describe(
      '<p>The reason code.</p> <p>If the target state is <code>healthy</code>, a reason code is not provided.</p> <p>If the target state is <code>initial</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Elb.RegistrationInProgress</code> - The target is in the process of being registered with the load balancer.</p> </li> <li> <p> <code>Elb.InitialHealthChecking</code> - The load balancer is still sending the target the minimum number of health checks required to determine its health status.</p> </li> </ul> <p>If the target state is <code>unhealthy</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Target.ResponseCodeMismatch</code> - The health checks did not return an expected HTTP code. Applies only to Application Load Balancers and Gateway Load Balancers.</p> </li> <li> <p> <code>Target.Timeout</code> - The health check requests timed out. Applies only to Application Load Balancers and Gateway Load Balancers.</p> </li> <li> <p> <code>Target.FailedHealthChecks</code> - The load balancer received an error while establishing a connection to the target or the target response was malformed.</p> </li> <li> <p> <code>Elb.InternalError</code> - The health checks failed due to an internal error. Applies only to Application Load Balancers.</p> </li> </ul> <p>If the target state is <code>unused</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Target.NotRegistered</code> - The target is not registered with the target group.</p> </li> <li> <p> <code>Target.NotInUse</code> - The target group is not used by any load balancer or the target is in an Availability Zone that is not enabled for its load balancer.</p> </li> <li> <p> <code>Target.InvalidState</code> - The target is in the stopped or terminated state.</p> </li> <li> <p> <code>Target.IpUnusable</code> - The target IP address is reserved for use by a load balancer.</p> </li> </ul> <p>If the target state is <code>draining</code>, the reason code can be the following value:</p> <ul> <li> <p> <code>Target.DeregistrationInProgress</code> - The target is in the process of being deregistered and the deregistration delay period has not expired.</p> </li> </ul> <p>If the target state is <code>unavailable</code>, the reason code can be the following value:</p> <ul> <li> <p> <code>Target.HealthCheckDisabled</code> - Health checks are disabled for the target group. Applies only to Application Load Balancers.</p> </li> <li> <p> <code>Elb.InternalError</code> - Target health is unavailable due to an internal error. Applies only to Network Load Balancers.</p> </li> </ul>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description of the target health that provides additional details. If the state is <code>healthy</code>, a description is not provided.',
    ),
  ),
}).describe('Information about the current health of a target.')

export type TargetHealth = typeof TargetHealthSchema.infer

export const TargetHealthDescriptionSchema = type({
  'Target?': type(TargetDescriptionSchema).and(
    type('unknown').describe('The description of the target.'),
  ),
  'HealthCheckPort?': type(HealthCheckPortSchema).and(
    type('unknown').describe('The port to use to connect with the target.'),
  ),
  'TargetHealth?': type(TargetHealthSchema).and(
    type('unknown').describe('The health information for the target.'),
  ),
}).describe('Information about the health of a target.')

export type TargetHealthDescription = typeof TargetHealthDescriptionSchema.infer

export const TargetHealthDescriptionsSchema = type(TargetHealthDescriptionSchema).array()

export type TargetHealthDescriptions = typeof TargetHealthDescriptionsSchema.infer

export const DescribeTargetHealthOutputSchema = type({
  'TargetHealthDescriptions?': type(TargetHealthDescriptionsSchema).and(
    type('unknown').describe('Information about the health of the targets.'),
  ),
})

export type DescribeTargetHealthOutput = typeof DescribeTargetHealthOutputSchema.infer

export const HealthUnavailableExceptionSchema = type('unknown')

export type HealthUnavailableException = typeof HealthUnavailableExceptionSchema.infer

export const ModifyListenerOutputSchema = type({
  'Listeners?': type(ListenersSchema).and(
    type('unknown').describe('Information about the modified listener.'),
  ),
})

export type ModifyListenerOutput = typeof ModifyListenerOutputSchema.infer

export const ModifyLoadBalancerAttributesOutputSchema = type({
  'Attributes?': type(LoadBalancerAttributesSchema).and(
    type('unknown').describe('Information about the load balancer attributes.'),
  ),
})

export type ModifyLoadBalancerAttributesOutput =
  typeof ModifyLoadBalancerAttributesOutputSchema.infer

export const ModifyRuleOutputSchema = type({
  'Rules?': type(RulesSchema).and(type('unknown').describe('Information about the modified rule.')),
})

export type ModifyRuleOutput = typeof ModifyRuleOutputSchema.infer

export const ModifyTargetGroupOutputSchema = type({
  'TargetGroups?': type(TargetGroupsSchema).and(
    type('unknown').describe('Information about the modified target group.'),
  ),
})

export type ModifyTargetGroupOutput = typeof ModifyTargetGroupOutputSchema.infer

export const ModifyTargetGroupAttributesOutputSchema = type({
  'Attributes?': type(TargetGroupAttributesSchema).and(
    type('unknown').describe('Information about the attributes.'),
  ),
})

export type ModifyTargetGroupAttributesOutput = typeof ModifyTargetGroupAttributesOutputSchema.infer

export const RegisterTargetsOutputSchema = type({})

export type RegisterTargetsOutput = typeof RegisterTargetsOutputSchema.infer

export const RemoveListenerCertificatesOutputSchema = type({})

export type RemoveListenerCertificatesOutput = typeof RemoveListenerCertificatesOutputSchema.infer

export const RemoveTagsOutputSchema = type({})

export type RemoveTagsOutput = typeof RemoveTagsOutputSchema.infer

export const SetIpAddressTypeOutputSchema = type({
  'IpAddressType?': type(IpAddressTypeSchema).and(type('unknown').describe('The IP address type.')),
})

export type SetIpAddressTypeOutput = typeof SetIpAddressTypeOutputSchema.infer

export const SetRulePrioritiesOutputSchema = type({
  'Rules?': type(RulesSchema).and(type('unknown').describe('Information about the rules.')),
})

export type SetRulePrioritiesOutput = typeof SetRulePrioritiesOutputSchema.infer

export const RulePrioritySchema = type('number.integer >= 1 & number.integer <= 50000')

export type RulePriority = typeof RulePrioritySchema.infer

export const RulePriorityPairSchema = type({
  'RuleArn?': type(RuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
  'Priority?': type(RulePrioritySchema).and(type('unknown').describe('The rule priority.')),
}).describe('Information about the priorities for the rules for a listener.')

export type RulePriorityPair = typeof RulePriorityPairSchema.infer

export const SetSecurityGroupsOutputSchema = type({
  'SecurityGroupIds?': type(SecurityGroupsSchema).and(
    type('unknown').describe('The IDs of the security groups associated with the load balancer.'),
  ),
})

export type SetSecurityGroupsOutput = typeof SetSecurityGroupsOutputSchema.infer

export const SetSubnetsOutputSchema = type({
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe('Information about the subnets.'),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe('[Network Load Balancers] The IP address type.'),
  ),
})

export type SetSubnetsOutput = typeof SetSubnetsOutputSchema.infer

export const AddListenerCertificatesInputSchema = type({
  ListenerArn: type(ListenerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
  Certificates: type(CertificateListSchema).and(
    type('unknown').describe(
      'The certificate to add. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
    ),
  ),
})

export type AddListenerCertificatesInput = typeof AddListenerCertificatesInputSchema.infer

export const ResourceArnsSchema = type(ResourceArnSchema).array()

export type ResourceArns = typeof ResourceArnsSchema.infer

export const AddTagsInputSchema = type({
  ResourceArns: type(ResourceArnsSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  Tags: type(TagListSchema).and(type('unknown').describe('The tags.')),
})

export type AddTagsInput = typeof AddTagsInputSchema.infer

export const AuthenticateCognitoActionAuthenticationRequestParamNameSchema = type('string')

export type AuthenticateCognitoActionAuthenticationRequestParamName =
  typeof AuthenticateCognitoActionAuthenticationRequestParamNameSchema.infer

export const AuthenticateOidcActionAuthenticationRequestParamNameSchema = type('string')

export type AuthenticateOidcActionAuthenticationRequestParamName =
  typeof AuthenticateOidcActionAuthenticationRequestParamNameSchema.infer

export const CreateListenerInputSchema = type({
  LoadBalancerArn: type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  'Protocol?': type(ProtocolEnumSchema).and(
    type('unknown').describe(
      'The protocol for connections from clients to the load balancer. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, and TCP_UDP. You can’t specify the UDP or TCP_UDP protocol if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.',
    ),
  ),
  'Port?': type(PortSchema).and(
    type('unknown').describe(
      'The port on which the load balancer is listening. You cannot specify a port for a Gateway Load Balancer.',
    ),
  ),
  'SslPolicy?': type(SslPolicyNameSchema).and(
    type('unknown').describe(
      '<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
    ),
  ),
  'Certificates?': type(CertificateListSchema).and(
    type('unknown').describe(
      '[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
    ),
  ),
  DefaultActions: type(ActionsSchema).and(
    type('unknown').describe('The actions for the default rule.'),
  ),
  'AlpnPolicy?': type(AlpnPolicyNameSchema).and(
    type('unknown').describe(
      '<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags to assign to the listener.')),
})

export type CreateListenerInput = typeof CreateListenerInputSchema.infer

export const SubnetsSchema = type(SubnetIdSchema).array()

export type Subnets = typeof SubnetsSchema.infer

export const SubnetMappingsSchema = type(SubnetMappingSchema).array()

export type SubnetMappings = typeof SubnetMappingsSchema.infer

export const CreateLoadBalancerInputSchema = type({
  Name: type(LoadBalancerNameSchema).and(
    type('unknown').describe(
      '<p>The name of the load balancer.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, must not begin or end with a hyphen, and must not begin with "internal-".</p>',
    ),
  ),
  'Subnets?': type(SubnetsSchema).and(
    type('unknown').describe(
      '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both. To specify an Elastic IP address, specify subnet mappings instead of subnets.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones.</p>',
    ),
  ),
  'SubnetMappings?': type(SubnetMappingsSchema).and(
    type('unknown').describe(
      '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p>',
    ),
  ),
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe(
      '[Application Load Balancers] The IDs of the security groups for the load balancer.',
    ),
  ),
  'Scheme?': type(LoadBalancerSchemeEnumSchema).and(
    type('unknown').describe(
      '<p>The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes. Therefore, Internet-facing load balancers can route requests from clients over the internet.</p> <p>The nodes of an internal load balancer have only private IP addresses. The DNS name of an internal load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore, internal load balancers can route requests only from clients with access to the VPC for the load balancer.</p> <p>The default is an Internet-facing load balancer.</p> <p>You cannot specify a scheme for a Gateway Load Balancer.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to assign to the load balancer.'),
  ),
  'Type?': type(LoadBalancerTypeEnumSchema).and(
    type('unknown').describe('The type of load balancer. The default is <code>application</code>.'),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      'The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). ',
    ),
  ),
  'CustomerOwnedIpv4Pool?': type(CustomerOwnedIpv4PoolSchema).and(
    type('unknown').describe(
      '[Application Load Balancers on Outposts] The ID of the customer-owned address pool (CoIP pool).',
    ),
  ),
})

export type CreateLoadBalancerInput = typeof CreateLoadBalancerInputSchema.infer

export const CreateRuleInputSchema = type({
  ListenerArn: type(ListenerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
  Conditions: type(RuleConditionListSchema).and(type('unknown').describe('The conditions.')),
  Priority: type(RulePrioritySchema).and(
    type('unknown').describe(
      "The rule priority. A listener can't have multiple rules with the same priority.",
    ),
  ),
  Actions: type(ActionsSchema).and(type('unknown').describe('The actions.')),
  'Tags?': type(TagListSchema).and(type('unknown').describe('The tags to assign to the rule.')),
})

export type CreateRuleInput = typeof CreateRuleInputSchema.infer

export const CreateTargetGroupInputSchema = type({
  Name: type(TargetGroupNameSchema).and(
    type('unknown').describe(
      '<p>The name of the target group.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, and must not begin or end with a hyphen.</p>',
    ),
  ),
  'Protocol?': type(ProtocolEnumSchema).and(
    type('unknown').describe(
      'The protocol to use for routing traffic to the targets. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, or TCP_UDP. For Gateway Load Balancers, the supported protocol is GENEVE. A TCP_UDP listener must be associated with a TCP_UDP target group. If the target is a Lambda function, this parameter does not apply.',
    ),
  ),
  'ProtocolVersion?': type(ProtocolVersionSchema).and(
    type('unknown').describe(
      '[HTTP/HTTPS protocol] The protocol version. Specify <code>GRPC</code> to send requests to targets using gRPC. Specify <code>HTTP2</code> to send requests to targets using HTTP/2. The default is <code>HTTP1</code>, which sends requests to targets using HTTP/1.1.',
    ),
  ),
  'Port?': type(PortSchema).and(
    type('unknown').describe(
      'The port on which the targets receive traffic. This port is used unless you specify a port override when registering the target. If the target is a Lambda function, this parameter does not apply. If the protocol is GENEVE, the supported port is 6081.',
    ),
  ),
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe(
      'The identifier of the virtual private cloud (VPC). If the target is a Lambda function, this parameter does not apply. Otherwise, this parameter is required.',
    ),
  ),
  'HealthCheckProtocol?': type(ProtocolEnumSchema).and(
    type('unknown').describe(
      'The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
    ),
  ),
  'HealthCheckPort?': type(HealthCheckPortSchema).and(
    type('unknown').describe(
      'The port the load balancer uses when performing health checks on targets. If the protocol is HTTP, HTTPS, TCP, TLS, UDP, or TCP_UDP, the default is <code>traffic-port</code>, which is the port on which each target receives traffic from the load balancer. If the protocol is GENEVE, the default is port 80.',
    ),
  ),
  'HealthCheckEnabled?': type(HealthCheckEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether health checks are enabled. If the target type is <code>lambda</code>, health checks are disabled by default but can be enabled. If the target type is <code>instance</code>, <code>ip</code>, or <code>alb</code>, health checks are always enabled and cannot be disabled.',
    ),
  ),
  'HealthCheckPath?': type(PathSchema).and(
    type('unknown').describe(
      '<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>',
    ),
  ),
  'HealthCheckIntervalSeconds?': type(HealthCheckIntervalSecondsSchema).and(
    type('unknown').describe(
      'The approximate amount of time, in seconds, between health checks of an individual target. The range is 5-300. If the target group protocol is TCP, TLS, UDP, TCP_UDP, HTTP or HTTPS, the default is 30 seconds. If the target group protocol is GENEVE, the default is 10 seconds. If the target type is <code>lambda</code>, the default is 35 seconds.',
    ),
  ),
  'HealthCheckTimeoutSeconds?': type(HealthCheckTimeoutSecondsSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, during which no response from a target means a failed health check. The range is 2–120 seconds. For target groups with a protocol of HTTP, the default is 6 seconds. For target groups with a protocol of TCP, TLS or HTTPS, the default is 10 seconds. For target groups with a protocol of GENEVE, the default is 5 seconds. If the target type is <code>lambda</code>, the default is 30 seconds.',
    ),
  ),
  'HealthyThresholdCount?': type(HealthCheckThresholdCountSchema).and(
    type('unknown').describe(
      'The number of consecutive health check successes required before considering a target healthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 5. For target groups with a protocol of GENEVE, the default is 5. If the target type is <code>lambda</code>, the default is 5.',
    ),
  ),
  'UnhealthyThresholdCount?': type(HealthCheckThresholdCountSchema).and(
    type('unknown').describe(
      'The number of consecutive health check failures required before considering a target unhealthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 2. For target groups with a protocol of GENEVE, the default is 2. If the target type is <code>lambda</code>, the default is 5.',
    ),
  ),
  'Matcher?': type(MatcherSchema).and(
    type('unknown').describe(
      '[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.',
    ),
  ),
  'TargetType?': type(TargetTypeEnumSchema).and(
    type('unknown').describe(
      "<p>The type of target that you must specify when registering targets with this target group. You can't specify targets for a target group using more than one target type.</p> <ul> <li> <p> <code>instance</code> - Register targets by instance ID. This is the default value.</p> </li> <li> <p> <code>ip</code> - Register targets by IP address. You can specify IP addresses from the subnets of the virtual private cloud (VPC) for the target group, the RFC 1918 range (10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16), and the RFC 6598 range (100.64.0.0/10). You can't specify publicly routable IP addresses.</p> </li> <li> <p> <code>lambda</code> - Register a single Lambda function as a target.</p> </li> <li> <p> <code>alb</code> - Register a single Application Load Balancer as a target.</p> </li> </ul>",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to assign to the target group.'),
  ),
  'IpAddressType?': type(TargetGroupIpAddressTypeEnumSchema).and(
    type('unknown').describe(
      'The type of IP address used for this target group. The possible values are <code>ipv4</code> and <code>ipv6</code>. This is an optional parameter. If not specified, the IP address type defaults to <code>ipv4</code>.',
    ),
  ),
})

export type CreateTargetGroupInput = typeof CreateTargetGroupInputSchema.infer

export const DeleteListenerInputSchema = type({
  ListenerArn: type(ListenerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
})

export type DeleteListenerInput = typeof DeleteListenerInputSchema.infer

export const DeleteLoadBalancerInputSchema = type({
  LoadBalancerArn: type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
})

export type DeleteLoadBalancerInput = typeof DeleteLoadBalancerInputSchema.infer

export const DeleteRuleInputSchema = type({
  RuleArn: type(RuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
})

export type DeleteRuleInput = typeof DeleteRuleInputSchema.infer

export const DeleteTargetGroupInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
})

export type DeleteTargetGroupInput = typeof DeleteTargetGroupInputSchema.infer

export const TargetDescriptionsSchema = type(TargetDescriptionSchema).array()

export type TargetDescriptions = typeof TargetDescriptionsSchema.infer

export const DeregisterTargetsInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  Targets: type(TargetDescriptionsSchema).and(
    type('unknown').describe(
      'The targets. If you specified a port override when you registered a target, you must specify both the target ID and the port when you deregister it.',
    ),
  ),
})

export type DeregisterTargetsInput = typeof DeregisterTargetsInputSchema.infer

export const PageSizeSchema = type('number.integer >= 1 & number.integer <= 400')

export type PageSize = typeof PageSizeSchema.infer

export const DescribeAccountLimitsInputSchema = type({
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results. (You received this marker from a previous call.)',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return with this call.'),
  ),
})

export type DescribeAccountLimitsInput = typeof DescribeAccountLimitsInputSchema.infer

export const DescribeListenerCertificatesInputSchema = type({
  ListenerArn: type(ListenerArnSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARN) of the listener.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results. (You received this marker from a previous call.)',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return with this call.'),
  ),
})

export type DescribeListenerCertificatesInput = typeof DescribeListenerCertificatesInputSchema.infer

export const ListenerArnsSchema = type(ListenerArnSchema).array()

export type ListenerArns = typeof ListenerArnsSchema.infer

export const DescribeListenersInputSchema = type({
  'LoadBalancerArn?': type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  'ListenerArns?': type(ListenerArnsSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARN) of the listeners.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results. (You received this marker from a previous call.)',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return with this call.'),
  ),
})

export type DescribeListenersInput = typeof DescribeListenersInputSchema.infer

export const DescribeLoadBalancerAttributesInputSchema = type({
  LoadBalancerArn: type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
})

export type DescribeLoadBalancerAttributesInput =
  typeof DescribeLoadBalancerAttributesInputSchema.infer

export const LoadBalancerNamesSchema = type(LoadBalancerNameSchema).array()

export type LoadBalancerNames = typeof LoadBalancerNamesSchema.infer

export const DescribeLoadBalancersInputSchema = type({
  'LoadBalancerArns?': type(LoadBalancerArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARN) of the load balancers. You can specify up to 20 load balancers in a single call.',
    ),
  ),
  'Names?': type(LoadBalancerNamesSchema).and(
    type('unknown').describe('The names of the load balancers.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results. (You received this marker from a previous call.)',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return with this call.'),
  ),
})

export type DescribeLoadBalancersInput = typeof DescribeLoadBalancersInputSchema.infer

export const RuleArnsSchema = type(RuleArnSchema).array()

export type RuleArns = typeof RuleArnsSchema.infer

export const DescribeRulesInputSchema = type({
  'ListenerArn?': type(ListenerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
  'RuleArns?': type(RuleArnsSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARN) of the rules.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results. (You received this marker from a previous call.)',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return with this call.'),
  ),
})

export type DescribeRulesInput = typeof DescribeRulesInputSchema.infer

export const SslPolicyNamesSchema = type(SslPolicyNameSchema).array()

export type SslPolicyNames = typeof SslPolicyNamesSchema.infer

export const DescribeSSLPoliciesInputSchema = type({
  'Names?': type(SslPolicyNamesSchema).and(type('unknown').describe('The names of the policies.')),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results. (You received this marker from a previous call.)',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return with this call.'),
  ),
  'LoadBalancerType?': type(LoadBalancerTypeEnumSchema).and(
    type('unknown').describe(
      ' The type of load balancer. The default lists the SSL policies for all load balancers.',
    ),
  ),
})

export type DescribeSSLPoliciesInput = typeof DescribeSSLPoliciesInputSchema.infer

export const DescribeTagsInputSchema = type({
  ResourceArns: type(ResourceArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARN) of the resources. You can specify up to 20 resources in a single call.',
    ),
  ),
})

export type DescribeTagsInput = typeof DescribeTagsInputSchema.infer

export const DescribeTargetGroupAttributesInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
})

export type DescribeTargetGroupAttributesInput =
  typeof DescribeTargetGroupAttributesInputSchema.infer

export const TargetGroupArnsSchema = type(TargetGroupArnSchema).array()

export type TargetGroupArns = typeof TargetGroupArnsSchema.infer

export const TargetGroupNamesSchema = type(TargetGroupNameSchema).array()

export type TargetGroupNames = typeof TargetGroupNamesSchema.infer

export const DescribeTargetGroupsInputSchema = type({
  'LoadBalancerArn?': type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  'TargetGroupArns?': type(TargetGroupArnsSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARN) of the target groups.'),
  ),
  'Names?': type(TargetGroupNamesSchema).and(
    type('unknown').describe('The names of the target groups.'),
  ),
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results. (You received this marker from a previous call.)',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return with this call.'),
  ),
})

export type DescribeTargetGroupsInput = typeof DescribeTargetGroupsInputSchema.infer

export const DescribeTargetHealthInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  'Targets?': type(TargetDescriptionsSchema).and(type('unknown').describe('The targets.')),
})

export type DescribeTargetHealthInput = typeof DescribeTargetHealthInputSchema.infer

export const ModifyListenerInputSchema = type({
  ListenerArn: type(ListenerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
  'Port?': type(PortSchema).and(
    type('unknown').describe(
      'The port for connections from clients to the load balancer. You cannot specify a port for a Gateway Load Balancer.',
    ),
  ),
  'Protocol?': type(ProtocolEnumSchema).and(
    type('unknown').describe(
      'The protocol for connections from clients to the load balancer. Application Load Balancers support the HTTP and HTTPS protocols. Network Load Balancers support the TCP, TLS, UDP, and TCP_UDP protocols. You can’t change the protocol to UDP or TCP_UDP if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.',
    ),
  ),
  'SslPolicy?': type(SslPolicyNameSchema).and(
    type('unknown').describe(
      '<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
    ),
  ),
  'Certificates?': type(CertificateListSchema).and(
    type('unknown').describe(
      '[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
    ),
  ),
  'DefaultActions?': type(ActionsSchema).and(
    type('unknown').describe('The actions for the default rule.'),
  ),
  'AlpnPolicy?': type(AlpnPolicyNameSchema).and(
    type('unknown').describe(
      '<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
    ),
  ),
})

export type ModifyListenerInput = typeof ModifyListenerInputSchema.infer

export const ModifyLoadBalancerAttributesInputSchema = type({
  LoadBalancerArn: type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  Attributes: type(LoadBalancerAttributesSchema).and(
    type('unknown').describe('The load balancer attributes.'),
  ),
})

export type ModifyLoadBalancerAttributesInput = typeof ModifyLoadBalancerAttributesInputSchema.infer

export const ModifyRuleInputSchema = type({
  RuleArn: type(RuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
  'Conditions?': type(RuleConditionListSchema).and(type('unknown').describe('The conditions.')),
  'Actions?': type(ActionsSchema).and(type('unknown').describe('The actions.')),
})

export type ModifyRuleInput = typeof ModifyRuleInputSchema.infer

export const ModifyTargetGroupAttributesInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  Attributes: type(TargetGroupAttributesSchema).and(type('unknown').describe('The attributes.')),
})

export type ModifyTargetGroupAttributesInput = typeof ModifyTargetGroupAttributesInputSchema.infer

export const ModifyTargetGroupInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  'HealthCheckProtocol?': type(ProtocolEnumSchema).and(
    type('unknown').describe(
      'The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. It is supported for health checks only if the protocol of the target group is TCP, TLS, UDP, or TCP_UDP. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
    ),
  ),
  'HealthCheckPort?': type(HealthCheckPortSchema).and(
    type('unknown').describe(
      'The port the load balancer uses when performing health checks on targets.',
    ),
  ),
  'HealthCheckPath?': type(PathSchema).and(
    type('unknown').describe(
      '<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>',
    ),
  ),
  'HealthCheckEnabled?': type(HealthCheckEnabledSchema).and(
    type('unknown').describe('Indicates whether health checks are enabled.'),
  ),
  'HealthCheckIntervalSeconds?': type(HealthCheckIntervalSecondsSchema).and(
    type('unknown').describe(
      'The approximate amount of time, in seconds, between health checks of an individual target.',
    ),
  ),
  'HealthCheckTimeoutSeconds?': type(HealthCheckTimeoutSecondsSchema).and(
    type('unknown').describe(
      '[HTTP/HTTPS health checks] The amount of time, in seconds, during which no response means a failed health check.',
    ),
  ),
  'HealthyThresholdCount?': type(HealthCheckThresholdCountSchema).and(
    type('unknown').describe(
      'The number of consecutive health checks successes required before considering an unhealthy target healthy.',
    ),
  ),
  'UnhealthyThresholdCount?': type(HealthCheckThresholdCountSchema).and(
    type('unknown').describe(
      'The number of consecutive health check failures required before considering the target unhealthy.',
    ),
  ),
  'Matcher?': type(MatcherSchema).and(
    type('unknown').describe(
      '[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.',
    ),
  ),
})

export type ModifyTargetGroupInput = typeof ModifyTargetGroupInputSchema.infer

export const RegisterTargetsInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  Targets: type(TargetDescriptionsSchema).and(type('unknown').describe('The targets.')),
})

export type RegisterTargetsInput = typeof RegisterTargetsInputSchema.infer

export const RemoveListenerCertificatesInputSchema = type({
  ListenerArn: type(ListenerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
  Certificates: type(CertificateListSchema).and(
    type('unknown').describe(
      'The certificate to remove. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
    ),
  ),
})

export type RemoveListenerCertificatesInput = typeof RemoveListenerCertificatesInputSchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const RemoveTagsInputSchema = type({
  ResourceArns: type(ResourceArnsSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe('The tag keys for the tags to remove.'),
  ),
})

export type RemoveTagsInput = typeof RemoveTagsInputSchema.infer

export const RulePriorityListSchema = type(RulePriorityPairSchema).array()

export type RulePriorityList = typeof RulePriorityListSchema.infer

export const SetIpAddressTypeInputSchema = type({
  LoadBalancerArn: type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  IpAddressType: type(IpAddressTypeSchema).and(
    type('unknown').describe(
      'The IP address type. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener.',
    ),
  ),
})

export type SetIpAddressTypeInput = typeof SetIpAddressTypeInputSchema.infer

export const SetRulePrioritiesInputSchema = type({
  RulePriorities: type(RulePriorityListSchema).and(
    type('unknown').describe('The rule priorities.'),
  ),
})

export type SetRulePrioritiesInput = typeof SetRulePrioritiesInputSchema.infer

export const SetSecurityGroupsInputSchema = type({
  LoadBalancerArn: type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  SecurityGroups: type(SecurityGroupsSchema).and(
    type('unknown').describe('The IDs of the security groups.'),
  ),
})

export type SetSecurityGroupsInput = typeof SetSecurityGroupsInputSchema.infer

export const SetSubnetsInputSchema = type({
  LoadBalancerArn: type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  'Subnets?': type(SubnetsSchema).and(
    type('unknown').describe(
      '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p>',
    ),
  ),
  'SubnetMappings?': type(SubnetMappingsSchema).and(
    type('unknown').describe(
      '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p>',
    ),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      '[Network Load Balancers] The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener. .',
    ),
  ),
})

export type SetSubnetsInput = typeof SetSubnetsInputSchema.infer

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

export const getActionAddListenerCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      ListenerArn: 'string',
      Certificates: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'CertificateArn?': type(CertificateArnSchema).and(
              type('unknown').describe('The Amazon Resource Name (ARN) of the certificate.'),
            ),
            'IsDefault?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
              ),
            ),
          }).describe('Information about an SSL server certificate.'),
        ).array(),
      ),
      Action: "'AddListenerCertificates'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionAddListenerCertificatesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'AddListenerCertificates'", Version: "'2015-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionAddTagsHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceArns: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceArnSchema).array(),
      ),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] >= 1')),
      ),
      Action: "'AddTags'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionAddTagsHandler = defineHandler({
  query: { '~standard': type({ Action: "'AddTags'", Version: "'2015-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateListenerHandler = defineHandler({
  query: {
    '~standard': type({
      LoadBalancerArn: 'string',
      'Protocol?': "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
      'Port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 65535'),
      'SslPolicy?': 'string',
      'Certificates?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'CertificateArn?': type(CertificateArnSchema).and(
              type('unknown').describe('The Amazon Resource Name (ARN) of the certificate.'),
            ),
            'IsDefault?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
              ),
            ),
          }).describe('Information about an SSL server certificate.'),
        ).array(),
      ),
      DefaultActions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            Type: type(ActionTypeEnumSchema).and(type('unknown').describe('The type of action.')),
            'TargetGroupArn?': type(TargetGroupArnSchema).and(
              type('unknown').describe(
                'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
              ),
            ),
            'AuthenticateOidcConfig?': type(
              type({
                Issuer: type(AuthenticateOidcActionIssuerSchema).and(
                  type('unknown').describe(
                    'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                AuthorizationEndpoint: type(AuthenticateOidcActionAuthorizationEndpointSchema).and(
                  type('unknown').describe(
                    'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                TokenEndpoint: type(AuthenticateOidcActionTokenEndpointSchema).and(
                  type('unknown').describe(
                    'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                UserInfoEndpoint: type(AuthenticateOidcActionUserInfoEndpointSchema).and(
                  type('unknown').describe(
                    'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                ClientId: type(AuthenticateOidcActionClientIdSchema).and(
                  type('unknown').describe('The OAuth 2.0 client identifier.'),
                ),
                'ClientSecret?': type(AuthenticateOidcActionClientSecretSchema).and(
                  type('unknown').describe(
                    'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                  ),
                ),
                'SessionCookieName?': type(AuthenticateOidcActionSessionCookieNameSchema).and(
                  type('unknown').describe(
                    'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                  ),
                ),
                'Scope?': type(AuthenticateOidcActionScopeSchema).and(
                  type('unknown').describe(
                    '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                  ),
                ),
                'SessionTimeout?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                  ),
                ),
                'AuthenticationRequestExtraParams?': type(
                  AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
                ).and(
                  type('unknown').describe(
                    'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                  ),
                ),
                'OnUnauthenticatedRequest?': type(
                  AuthenticateOidcActionConditionalBehaviorEnumSchema,
                ).and(
                  type('unknown').describe(
                    '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                  ),
                ),
                'UseExistingClientSecret?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                  ),
                ),
              }).describe(
                'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
              ),
            ).and(
              type('unknown').describe(
                '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
              ),
            ),
            'AuthenticateCognitoConfig?': type(
              type({
                UserPoolArn: type(AuthenticateCognitoActionUserPoolArnSchema).and(
                  type('unknown').describe(
                    'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                  ),
                ),
                UserPoolClientId: type(AuthenticateCognitoActionUserPoolClientIdSchema).and(
                  type('unknown').describe('The ID of the Amazon Cognito user pool client.'),
                ),
                UserPoolDomain: type(AuthenticateCognitoActionUserPoolDomainSchema).and(
                  type('unknown').describe(
                    'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                  ),
                ),
                'SessionCookieName?': type(AuthenticateCognitoActionSessionCookieNameSchema).and(
                  type('unknown').describe(
                    'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                  ),
                ),
                'Scope?': type(AuthenticateCognitoActionScopeSchema).and(
                  type('unknown').describe(
                    '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                  ),
                ),
                'SessionTimeout?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                  ),
                ),
                'AuthenticationRequestExtraParams?': type(
                  AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
                ).and(
                  type('unknown').describe(
                    'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                  ),
                ),
                'OnUnauthenticatedRequest?': type(
                  AuthenticateCognitoActionConditionalBehaviorEnumSchema,
                ).and(
                  type('unknown').describe(
                    '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                  ),
                ),
              }).describe(
                'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
              ),
            ).and(
              type('unknown').describe(
                '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
              ),
            ),
            'Order?': type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 50000'),
            ).and(
              type('unknown').describe(
                'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
              ),
            ),
            'RedirectConfig?': type(RedirectActionConfigSchema).and(
              type('unknown').describe(
                '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
              ),
            ),
            'FixedResponseConfig?': type(FixedResponseActionConfigSchema).and(
              type('unknown').describe(
                '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
              ),
            ),
            'ForwardConfig?': type(
              type({
                'TargetGroups?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'TargetGroupArn?': type(TargetGroupArnSchema).and(
                          type('unknown').describe(
                            'The Amazon Resource Name (ARN) of the target group.',
                          ),
                        ),
                        'Weight?': type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).and(type('unknown').describe('The weight. The range is 0 to 999.')),
                      }).describe(
                        'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                      ),
                    ).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'The target groups. For Network Load Balancers, you can specify a single target group.',
                  ),
                ),
                'TargetGroupStickinessConfig?': type(
                  type({
                    'Enabled?': type(
                      type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                    ).and(
                      type('unknown').describe(
                        'Indicates whether target group stickiness is enabled.',
                      ),
                    ),
                    'DurationSeconds?': type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).and(
                      type('unknown').describe(
                        'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                      ),
                    ),
                  }).describe('Information about the target group stickiness for a rule.'),
                ).and(type('unknown').describe('The target group stickiness for the rule.')),
              }).describe('Information about a forward action.'),
            ).and(
              type('unknown').describe(
                'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
              ),
            ),
          }).describe(
            '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
          ),
        ).array(),
      ),
      'AlpnPolicy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AlpnPolicyValueSchema).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] >= 1')),
      ),
      Action: "'CreateListener'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateListenerHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateListener'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateLoadBalancerHandler = defineHandler({
  query: {
    '~standard': type({
      Name: 'string',
      'Subnets?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubnetIdSchema).array(),
      ),
      'SubnetMappings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubnetMappingSchema).array(),
      ),
      'SecurityGroups?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SecurityGroupIdSchema).array(),
      ),
      'Scheme?': "'internet-facing' | 'internal'",
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] >= 1')),
      ),
      'Type?': "'application' | 'network' | 'gateway'",
      'IpAddressType?': "'ipv4' | 'dualstack'",
      'CustomerOwnedIpv4Pool?': type('string')
        .and(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Action: "'CreateLoadBalancer'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateLoadBalancerHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateLoadBalancer'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateRuleHandler = defineHandler({
  query: {
    '~standard': type({
      ListenerArn: 'string',
      Conditions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'Field?': type(ConditionFieldNameSchema).and(
              type('unknown').describe(
                '<p>The field in the HTTP request. The following are the possible values:</p> <ul> <li> <p> <code>http-header</code> </p> </li> <li> <p> <code>http-request-method</code> </p> </li> <li> <p> <code>host-header</code> </p> </li> <li> <p> <code>path-pattern</code> </p> </li> <li> <p> <code>query-string</code> </p> </li> <li> <p> <code>source-ip</code> </p> </li> </ul>',
              ),
            ),
            'Values?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(StringValueSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                '<p>The condition value. Specify only when <code>Field</code> is <code>host-header</code> or <code>path-pattern</code>. Alternatively, to specify multiple host names or multiple path patterns, use <code>HostHeaderConfig</code> or <code>PathPatternConfig</code>.</p> <p>If <code>Field</code> is <code>host-header</code> and you are not using <code>HostHeaderConfig</code>, you can specify a single host name (for example, my.example.com) in <code>Values</code>. A host name is case insensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>- .</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul> <p>If <code>Field</code> is <code>path-pattern</code> and you are not using <code>PathPatternConfig</code>, you can specify a single path pattern (for example, /img/*) in <code>Values</code>. A path pattern is case-sensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>_ - . $ / ~ " \' @ : +</p> </li> <li> <p>&amp; (using &amp;amp;)</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul>',
              ),
            ),
            'HostHeaderConfig?': type(
              type({
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(StringValueSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
                  ),
                ),
              }).describe('Information about a host header condition.'),
            ).and(
              type('unknown').describe(
                'Information for a host header condition. Specify only when <code>Field</code> is <code>host-header</code>.',
              ),
            ),
            'PathPatternConfig?': type(
              type({
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(StringValueSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
                  ),
                ),
              }).describe('Information about a path pattern condition.'),
            ).and(
              type('unknown').describe(
                'Information for a path pattern condition. Specify only when <code>Field</code> is <code>path-pattern</code>.',
              ),
            ),
            'HttpHeaderConfig?': type(
              type({
                'HttpHeaderName?': type(HttpHeaderConditionNameSchema).and(
                  type('unknown').describe(
                    "<p>The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.</p> <p>You can't use an HTTP header condition to specify the host header. Use <a>HostHeaderConditionConfig</a> to specify a host header condition.</p>",
                  ),
                ),
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(StringValueSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    '<p>The strings to compare against the value of the HTTP header. The maximum size of each string is 128 characters. The comparison strings are case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If the same header appears multiple times in the request, we search them in order until a match is found.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the value of the HTTP header. To require that all of the strings are a match, create one condition per string.</p>',
                  ),
                ),
              }).describe(
                '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
              ),
            ).and(
              type('unknown').describe(
                'Information for an HTTP header condition. Specify only when <code>Field</code> is <code>http-header</code>.',
              ),
            ),
            'QueryStringConfig?': type(
              type({
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(QueryStringKeyValuePairSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
                  ),
                ),
              }).describe(
                "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
              ),
            ).and(
              type('unknown').describe(
                'Information for a query string condition. Specify only when <code>Field</code> is <code>query-string</code>.',
              ),
            ),
            'HttpRequestMethodConfig?': type(
              type({
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(StringValueSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
                  ),
                ),
              }).describe(
                '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
              ),
            ).and(
              type('unknown').describe(
                'Information for an HTTP method condition. Specify only when <code>Field</code> is <code>http-request-method</code>.',
              ),
            ),
            'SourceIpConfig?': type(
              type({
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(StringValueSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
                  ),
                ),
              }).describe(
                '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
              ),
            ).and(
              type('unknown').describe(
                'Information for a source IP condition. Specify only when <code>Field</code> is <code>source-ip</code>.',
              ),
            ),
          }).describe(
            '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
          ),
        ).array(),
      ),
      Priority: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000'),
      Actions: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            Type: type(ActionTypeEnumSchema).and(type('unknown').describe('The type of action.')),
            'TargetGroupArn?': type(TargetGroupArnSchema).and(
              type('unknown').describe(
                'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
              ),
            ),
            'AuthenticateOidcConfig?': type(
              type({
                Issuer: type(AuthenticateOidcActionIssuerSchema).and(
                  type('unknown').describe(
                    'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                AuthorizationEndpoint: type(AuthenticateOidcActionAuthorizationEndpointSchema).and(
                  type('unknown').describe(
                    'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                TokenEndpoint: type(AuthenticateOidcActionTokenEndpointSchema).and(
                  type('unknown').describe(
                    'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                UserInfoEndpoint: type(AuthenticateOidcActionUserInfoEndpointSchema).and(
                  type('unknown').describe(
                    'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                ClientId: type(AuthenticateOidcActionClientIdSchema).and(
                  type('unknown').describe('The OAuth 2.0 client identifier.'),
                ),
                'ClientSecret?': type(AuthenticateOidcActionClientSecretSchema).and(
                  type('unknown').describe(
                    'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                  ),
                ),
                'SessionCookieName?': type(AuthenticateOidcActionSessionCookieNameSchema).and(
                  type('unknown').describe(
                    'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                  ),
                ),
                'Scope?': type(AuthenticateOidcActionScopeSchema).and(
                  type('unknown').describe(
                    '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                  ),
                ),
                'SessionTimeout?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                  ),
                ),
                'AuthenticationRequestExtraParams?': type(
                  AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
                ).and(
                  type('unknown').describe(
                    'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                  ),
                ),
                'OnUnauthenticatedRequest?': type(
                  AuthenticateOidcActionConditionalBehaviorEnumSchema,
                ).and(
                  type('unknown').describe(
                    '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                  ),
                ),
                'UseExistingClientSecret?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                  ),
                ),
              }).describe(
                'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
              ),
            ).and(
              type('unknown').describe(
                '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
              ),
            ),
            'AuthenticateCognitoConfig?': type(
              type({
                UserPoolArn: type(AuthenticateCognitoActionUserPoolArnSchema).and(
                  type('unknown').describe(
                    'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                  ),
                ),
                UserPoolClientId: type(AuthenticateCognitoActionUserPoolClientIdSchema).and(
                  type('unknown').describe('The ID of the Amazon Cognito user pool client.'),
                ),
                UserPoolDomain: type(AuthenticateCognitoActionUserPoolDomainSchema).and(
                  type('unknown').describe(
                    'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                  ),
                ),
                'SessionCookieName?': type(AuthenticateCognitoActionSessionCookieNameSchema).and(
                  type('unknown').describe(
                    'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                  ),
                ),
                'Scope?': type(AuthenticateCognitoActionScopeSchema).and(
                  type('unknown').describe(
                    '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                  ),
                ),
                'SessionTimeout?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                  ),
                ),
                'AuthenticationRequestExtraParams?': type(
                  AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
                ).and(
                  type('unknown').describe(
                    'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                  ),
                ),
                'OnUnauthenticatedRequest?': type(
                  AuthenticateCognitoActionConditionalBehaviorEnumSchema,
                ).and(
                  type('unknown').describe(
                    '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                  ),
                ),
              }).describe(
                'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
              ),
            ).and(
              type('unknown').describe(
                '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
              ),
            ),
            'Order?': type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 50000'),
            ).and(
              type('unknown').describe(
                'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
              ),
            ),
            'RedirectConfig?': type(RedirectActionConfigSchema).and(
              type('unknown').describe(
                '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
              ),
            ),
            'FixedResponseConfig?': type(FixedResponseActionConfigSchema).and(
              type('unknown').describe(
                '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
              ),
            ),
            'ForwardConfig?': type(
              type({
                'TargetGroups?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'TargetGroupArn?': type(TargetGroupArnSchema).and(
                          type('unknown').describe(
                            'The Amazon Resource Name (ARN) of the target group.',
                          ),
                        ),
                        'Weight?': type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).and(type('unknown').describe('The weight. The range is 0 to 999.')),
                      }).describe(
                        'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                      ),
                    ).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'The target groups. For Network Load Balancers, you can specify a single target group.',
                  ),
                ),
                'TargetGroupStickinessConfig?': type(
                  type({
                    'Enabled?': type(
                      type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                    ).and(
                      type('unknown').describe(
                        'Indicates whether target group stickiness is enabled.',
                      ),
                    ),
                    'DurationSeconds?': type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).and(
                      type('unknown').describe(
                        'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                      ),
                    ),
                  }).describe('Information about the target group stickiness for a rule.'),
                ).and(type('unknown').describe('The target group stickiness for the rule.')),
              }).describe('Information about a forward action.'),
            ).and(
              type('unknown').describe(
                'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
              ),
            ),
          }).describe(
            '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
          ),
        ).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] >= 1')),
      ),
      Action: "'CreateRule'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateRuleHandler = defineHandler({
  query: { '~standard': type({ Action: "'CreateRule'", Version: "'2015-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionCreateTargetGroupHandler = defineHandler({
  query: {
    '~standard': type({
      Name: 'string',
      'Protocol?': "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
      'ProtocolVersion?': 'string',
      'Port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 65535'),
      'VpcId?': 'string',
      'HealthCheckProtocol?': "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
      'HealthCheckPort?': 'string',
      'HealthCheckEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'HealthCheckPath?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'HealthCheckIntervalSeconds?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 300'),
      'HealthCheckTimeoutSeconds?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 120'),
      'HealthyThresholdCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 10'),
      'UnhealthyThresholdCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 10'),
      'Matcher?': type({
        'HttpCode?': type(HttpCodeSchema).and(
          type('unknown').describe(
            '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
          ),
        ),
        'GrpcCode?': type(GrpcCodeSchema).and(
          type('unknown').describe(
            'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
          ),
        ),
      }).describe(
        'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
      ),
      'TargetType?': "'instance' | 'ip' | 'lambda' | 'alb'",
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] >= 1')),
      ),
      'IpAddressType?': "'ipv4' | 'ipv6'",
      Action: "'CreateTargetGroup'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionCreateTargetGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'CreateTargetGroup'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteListenerHandler = defineHandler({
  query: {
    '~standard': type({
      ListenerArn: 'string',
      Action: "'DeleteListener'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteListenerHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteListener'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteLoadBalancerHandler = defineHandler({
  query: {
    '~standard': type({
      LoadBalancerArn: 'string',
      Action: "'DeleteLoadBalancer'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteLoadBalancerHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteLoadBalancer'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteRuleHandler = defineHandler({
  query: {
    '~standard': type({ RuleArn: 'string', Action: "'DeleteRule'", Version: "'2015-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteRuleHandler = defineHandler({
  query: { '~standard': type({ Action: "'DeleteRule'", Version: "'2015-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeleteTargetGroupHandler = defineHandler({
  query: {
    '~standard': type({
      TargetGroupArn: 'string',
      Action: "'DeleteTargetGroup'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeleteTargetGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeleteTargetGroup'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDeregisterTargetsHandler = defineHandler({
  query: {
    '~standard': type({
      TargetGroupArn: 'string',
      Targets: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            Id: type(TargetIdSchema).and(
              type('unknown').describe(
                'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
              ),
            ),
            'Port?': type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 65535'),
            ).and(
              type('unknown').describe(
                'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
              ),
            ),
            'AvailabilityZone?': type(ZoneNameSchema).and(
              type('unknown').describe(
                '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
              ),
            ),
          }).describe('Information about a target.'),
        ).array(),
      ),
      Action: "'DeregisterTargets'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDeregisterTargetsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DeregisterTargets'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeAccountLimitsHandler = defineHandler({
  query: {
    '~standard': type({
      'Marker?': 'string',
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      Action: "'DescribeAccountLimits'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeAccountLimitsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeAccountLimits'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeListenerCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      ListenerArn: 'string',
      'Marker?': 'string',
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      Action: "'DescribeListenerCertificates'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeListenerCertificatesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeListenerCertificates'", Version: "'2015-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeListenersHandler = defineHandler({
  query: {
    '~standard': type({
      'LoadBalancerArn?': 'string',
      'ListenerArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ListenerArnSchema).array(),
      ),
      'Marker?': 'string',
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      Action: "'DescribeListeners'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeListenersHandler = defineHandler({
  query: {
    '~standard': type({
      'Marker?': 'string',
      Action: "'DescribeListeners'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeLoadBalancerAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      LoadBalancerArn: 'string',
      Action: "'DescribeLoadBalancerAttributes'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeLoadBalancerAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeLoadBalancerAttributes'", Version: "'2015-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeLoadBalancersHandler = defineHandler({
  query: {
    '~standard': type({
      'LoadBalancerArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(LoadBalancerArnSchema).array(),
      ),
      'Names?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(LoadBalancerNameSchema).array(),
      ),
      'Marker?': 'string',
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      Action: "'DescribeLoadBalancers'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeLoadBalancersHandler = defineHandler({
  query: {
    '~standard': type({
      'Marker?': 'string',
      Action: "'DescribeLoadBalancers'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'ListenerArn?': 'string',
      'RuleArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RuleArnSchema).array(),
      ),
      'Marker?': 'string',
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      Action: "'DescribeRules'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeRulesHandler = defineHandler({
  query: { '~standard': type({ Action: "'DescribeRules'", Version: "'2015-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeSSLPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'Names?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SslPolicyNameSchema).array(),
      ),
      'Marker?': 'string',
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      'LoadBalancerType?': "'application' | 'network' | 'gateway'",
      Action: "'DescribeSSLPolicies'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeSSLPoliciesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeSSLPolicies'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeTagsHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceArns: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceArnSchema).array(),
      ),
      Action: "'DescribeTags'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeTagsHandler = defineHandler({
  query: { '~standard': type({ Action: "'DescribeTags'", Version: "'2015-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeTargetGroupAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      TargetGroupArn: 'string',
      Action: "'DescribeTargetGroupAttributes'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeTargetGroupAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeTargetGroupAttributes'", Version: "'2015-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeTargetGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'LoadBalancerArn?': 'string',
      'TargetGroupArns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TargetGroupArnSchema).array(),
      ),
      'Names?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TargetGroupNameSchema).array(),
      ),
      'Marker?': 'string',
      'PageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 400'),
      Action: "'DescribeTargetGroups'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeTargetGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'Marker?': 'string',
      Action: "'DescribeTargetGroups'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionDescribeTargetHealthHandler = defineHandler({
  query: {
    '~standard': type({
      TargetGroupArn: 'string',
      'Targets?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            Id: type(TargetIdSchema).and(
              type('unknown').describe(
                'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
              ),
            ),
            'Port?': type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 65535'),
            ).and(
              type('unknown').describe(
                'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
              ),
            ),
            'AvailabilityZone?': type(ZoneNameSchema).and(
              type('unknown').describe(
                '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
              ),
            ),
          }).describe('Information about a target.'),
        ).array(),
      ),
      Action: "'DescribeTargetHealth'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionDescribeTargetHealthHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'DescribeTargetHealth'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyListenerHandler = defineHandler({
  query: {
    '~standard': type({
      ListenerArn: 'string',
      'Port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 65535'),
      'Protocol?': "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
      'SslPolicy?': 'string',
      'Certificates?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'CertificateArn?': type(CertificateArnSchema).and(
              type('unknown').describe('The Amazon Resource Name (ARN) of the certificate.'),
            ),
            'IsDefault?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
              ),
            ),
          }).describe('Information about an SSL server certificate.'),
        ).array(),
      ),
      'DefaultActions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            Type: type(ActionTypeEnumSchema).and(type('unknown').describe('The type of action.')),
            'TargetGroupArn?': type(TargetGroupArnSchema).and(
              type('unknown').describe(
                'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
              ),
            ),
            'AuthenticateOidcConfig?': type(
              type({
                Issuer: type(AuthenticateOidcActionIssuerSchema).and(
                  type('unknown').describe(
                    'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                AuthorizationEndpoint: type(AuthenticateOidcActionAuthorizationEndpointSchema).and(
                  type('unknown').describe(
                    'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                TokenEndpoint: type(AuthenticateOidcActionTokenEndpointSchema).and(
                  type('unknown').describe(
                    'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                UserInfoEndpoint: type(AuthenticateOidcActionUserInfoEndpointSchema).and(
                  type('unknown').describe(
                    'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                ClientId: type(AuthenticateOidcActionClientIdSchema).and(
                  type('unknown').describe('The OAuth 2.0 client identifier.'),
                ),
                'ClientSecret?': type(AuthenticateOidcActionClientSecretSchema).and(
                  type('unknown').describe(
                    'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                  ),
                ),
                'SessionCookieName?': type(AuthenticateOidcActionSessionCookieNameSchema).and(
                  type('unknown').describe(
                    'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                  ),
                ),
                'Scope?': type(AuthenticateOidcActionScopeSchema).and(
                  type('unknown').describe(
                    '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                  ),
                ),
                'SessionTimeout?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                  ),
                ),
                'AuthenticationRequestExtraParams?': type(
                  AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
                ).and(
                  type('unknown').describe(
                    'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                  ),
                ),
                'OnUnauthenticatedRequest?': type(
                  AuthenticateOidcActionConditionalBehaviorEnumSchema,
                ).and(
                  type('unknown').describe(
                    '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                  ),
                ),
                'UseExistingClientSecret?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                  ),
                ),
              }).describe(
                'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
              ),
            ).and(
              type('unknown').describe(
                '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
              ),
            ),
            'AuthenticateCognitoConfig?': type(
              type({
                UserPoolArn: type(AuthenticateCognitoActionUserPoolArnSchema).and(
                  type('unknown').describe(
                    'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                  ),
                ),
                UserPoolClientId: type(AuthenticateCognitoActionUserPoolClientIdSchema).and(
                  type('unknown').describe('The ID of the Amazon Cognito user pool client.'),
                ),
                UserPoolDomain: type(AuthenticateCognitoActionUserPoolDomainSchema).and(
                  type('unknown').describe(
                    'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                  ),
                ),
                'SessionCookieName?': type(AuthenticateCognitoActionSessionCookieNameSchema).and(
                  type('unknown').describe(
                    'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                  ),
                ),
                'Scope?': type(AuthenticateCognitoActionScopeSchema).and(
                  type('unknown').describe(
                    '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                  ),
                ),
                'SessionTimeout?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                  ),
                ),
                'AuthenticationRequestExtraParams?': type(
                  AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
                ).and(
                  type('unknown').describe(
                    'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                  ),
                ),
                'OnUnauthenticatedRequest?': type(
                  AuthenticateCognitoActionConditionalBehaviorEnumSchema,
                ).and(
                  type('unknown').describe(
                    '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                  ),
                ),
              }).describe(
                'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
              ),
            ).and(
              type('unknown').describe(
                '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
              ),
            ),
            'Order?': type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 50000'),
            ).and(
              type('unknown').describe(
                'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
              ),
            ),
            'RedirectConfig?': type(RedirectActionConfigSchema).and(
              type('unknown').describe(
                '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
              ),
            ),
            'FixedResponseConfig?': type(FixedResponseActionConfigSchema).and(
              type('unknown').describe(
                '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
              ),
            ),
            'ForwardConfig?': type(
              type({
                'TargetGroups?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'TargetGroupArn?': type(TargetGroupArnSchema).and(
                          type('unknown').describe(
                            'The Amazon Resource Name (ARN) of the target group.',
                          ),
                        ),
                        'Weight?': type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).and(type('unknown').describe('The weight. The range is 0 to 999.')),
                      }).describe(
                        'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                      ),
                    ).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'The target groups. For Network Load Balancers, you can specify a single target group.',
                  ),
                ),
                'TargetGroupStickinessConfig?': type(
                  type({
                    'Enabled?': type(
                      type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                    ).and(
                      type('unknown').describe(
                        'Indicates whether target group stickiness is enabled.',
                      ),
                    ),
                    'DurationSeconds?': type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).and(
                      type('unknown').describe(
                        'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                      ),
                    ),
                  }).describe('Information about the target group stickiness for a rule.'),
                ).and(type('unknown').describe('The target group stickiness for the rule.')),
              }).describe('Information about a forward action.'),
            ).and(
              type('unknown').describe(
                'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
              ),
            ),
          }).describe(
            '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
          ),
        ).array(),
      ),
      'AlpnPolicy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AlpnPolicyValueSchema).array(),
      ),
      Action: "'ModifyListener'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyListenerHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyListener'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyLoadBalancerAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      LoadBalancerArn: 'string',
      Attributes: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(LoadBalancerAttributeSchema).array()).and(type('unknown[] <= 20')),
      ),
      Action: "'ModifyLoadBalancerAttributes'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyLoadBalancerAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyLoadBalancerAttributes'", Version: "'2015-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyRuleHandler = defineHandler({
  query: {
    '~standard': type({
      RuleArn: 'string',
      'Conditions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'Field?': type(ConditionFieldNameSchema).and(
              type('unknown').describe(
                '<p>The field in the HTTP request. The following are the possible values:</p> <ul> <li> <p> <code>http-header</code> </p> </li> <li> <p> <code>http-request-method</code> </p> </li> <li> <p> <code>host-header</code> </p> </li> <li> <p> <code>path-pattern</code> </p> </li> <li> <p> <code>query-string</code> </p> </li> <li> <p> <code>source-ip</code> </p> </li> </ul>',
              ),
            ),
            'Values?': type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(StringValueSchema).array(),
              ),
            ).and(
              type('unknown').describe(
                '<p>The condition value. Specify only when <code>Field</code> is <code>host-header</code> or <code>path-pattern</code>. Alternatively, to specify multiple host names or multiple path patterns, use <code>HostHeaderConfig</code> or <code>PathPatternConfig</code>.</p> <p>If <code>Field</code> is <code>host-header</code> and you are not using <code>HostHeaderConfig</code>, you can specify a single host name (for example, my.example.com) in <code>Values</code>. A host name is case insensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>- .</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul> <p>If <code>Field</code> is <code>path-pattern</code> and you are not using <code>PathPatternConfig</code>, you can specify a single path pattern (for example, /img/*) in <code>Values</code>. A path pattern is case-sensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>_ - . $ / ~ " \' @ : +</p> </li> <li> <p>&amp; (using &amp;amp;)</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul>',
              ),
            ),
            'HostHeaderConfig?': type(
              type({
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(StringValueSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
                  ),
                ),
              }).describe('Information about a host header condition.'),
            ).and(
              type('unknown').describe(
                'Information for a host header condition. Specify only when <code>Field</code> is <code>host-header</code>.',
              ),
            ),
            'PathPatternConfig?': type(
              type({
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(StringValueSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
                  ),
                ),
              }).describe('Information about a path pattern condition.'),
            ).and(
              type('unknown').describe(
                'Information for a path pattern condition. Specify only when <code>Field</code> is <code>path-pattern</code>.',
              ),
            ),
            'HttpHeaderConfig?': type(
              type({
                'HttpHeaderName?': type(HttpHeaderConditionNameSchema).and(
                  type('unknown').describe(
                    "<p>The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.</p> <p>You can't use an HTTP header condition to specify the host header. Use <a>HostHeaderConditionConfig</a> to specify a host header condition.</p>",
                  ),
                ),
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(StringValueSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    '<p>The strings to compare against the value of the HTTP header. The maximum size of each string is 128 characters. The comparison strings are case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If the same header appears multiple times in the request, we search them in order until a match is found.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the value of the HTTP header. To require that all of the strings are a match, create one condition per string.</p>',
                  ),
                ),
              }).describe(
                '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
              ),
            ).and(
              type('unknown').describe(
                'Information for an HTTP header condition. Specify only when <code>Field</code> is <code>http-header</code>.',
              ),
            ),
            'QueryStringConfig?': type(
              type({
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(QueryStringKeyValuePairSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
                  ),
                ),
              }).describe(
                "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
              ),
            ).and(
              type('unknown').describe(
                'Information for a query string condition. Specify only when <code>Field</code> is <code>query-string</code>.',
              ),
            ),
            'HttpRequestMethodConfig?': type(
              type({
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(StringValueSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
                  ),
                ),
              }).describe(
                '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
              ),
            ).and(
              type('unknown').describe(
                'Information for an HTTP method condition. Specify only when <code>Field</code> is <code>http-request-method</code>.',
              ),
            ),
            'SourceIpConfig?': type(
              type({
                'Values?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(StringValueSchema).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
                  ),
                ),
              }).describe(
                '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
              ),
            ).and(
              type('unknown').describe(
                'Information for a source IP condition. Specify only when <code>Field</code> is <code>source-ip</code>.',
              ),
            ),
          }).describe(
            '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
          ),
        ).array(),
      ),
      'Actions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            Type: type(ActionTypeEnumSchema).and(type('unknown').describe('The type of action.')),
            'TargetGroupArn?': type(TargetGroupArnSchema).and(
              type('unknown').describe(
                'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
              ),
            ),
            'AuthenticateOidcConfig?': type(
              type({
                Issuer: type(AuthenticateOidcActionIssuerSchema).and(
                  type('unknown').describe(
                    'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                AuthorizationEndpoint: type(AuthenticateOidcActionAuthorizationEndpointSchema).and(
                  type('unknown').describe(
                    'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                TokenEndpoint: type(AuthenticateOidcActionTokenEndpointSchema).and(
                  type('unknown').describe(
                    'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                UserInfoEndpoint: type(AuthenticateOidcActionUserInfoEndpointSchema).and(
                  type('unknown').describe(
                    'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                  ),
                ),
                ClientId: type(AuthenticateOidcActionClientIdSchema).and(
                  type('unknown').describe('The OAuth 2.0 client identifier.'),
                ),
                'ClientSecret?': type(AuthenticateOidcActionClientSecretSchema).and(
                  type('unknown').describe(
                    'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                  ),
                ),
                'SessionCookieName?': type(AuthenticateOidcActionSessionCookieNameSchema).and(
                  type('unknown').describe(
                    'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                  ),
                ),
                'Scope?': type(AuthenticateOidcActionScopeSchema).and(
                  type('unknown').describe(
                    '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                  ),
                ),
                'SessionTimeout?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                  ),
                ),
                'AuthenticationRequestExtraParams?': type(
                  AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
                ).and(
                  type('unknown').describe(
                    'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                  ),
                ),
                'OnUnauthenticatedRequest?': type(
                  AuthenticateOidcActionConditionalBehaviorEnumSchema,
                ).and(
                  type('unknown').describe(
                    '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                  ),
                ),
                'UseExistingClientSecret?': type(
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                ).and(
                  type('unknown').describe(
                    'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                  ),
                ),
              }).describe(
                'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
              ),
            ).and(
              type('unknown').describe(
                '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
              ),
            ),
            'AuthenticateCognitoConfig?': type(
              type({
                UserPoolArn: type(AuthenticateCognitoActionUserPoolArnSchema).and(
                  type('unknown').describe(
                    'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                  ),
                ),
                UserPoolClientId: type(AuthenticateCognitoActionUserPoolClientIdSchema).and(
                  type('unknown').describe('The ID of the Amazon Cognito user pool client.'),
                ),
                UserPoolDomain: type(AuthenticateCognitoActionUserPoolDomainSchema).and(
                  type('unknown').describe(
                    'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                  ),
                ),
                'SessionCookieName?': type(AuthenticateCognitoActionSessionCookieNameSchema).and(
                  type('unknown').describe(
                    'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                  ),
                ),
                'Scope?': type(AuthenticateCognitoActionScopeSchema).and(
                  type('unknown').describe(
                    '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                  ),
                ),
                'SessionTimeout?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                  ),
                ),
                'AuthenticationRequestExtraParams?': type(
                  AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
                ).and(
                  type('unknown').describe(
                    'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                  ),
                ),
                'OnUnauthenticatedRequest?': type(
                  AuthenticateCognitoActionConditionalBehaviorEnumSchema,
                ).and(
                  type('unknown').describe(
                    '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                  ),
                ),
              }).describe(
                'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
              ),
            ).and(
              type('unknown').describe(
                '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
              ),
            ),
            'Order?': type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 50000'),
            ).and(
              type('unknown').describe(
                'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
              ),
            ),
            'RedirectConfig?': type(RedirectActionConfigSchema).and(
              type('unknown').describe(
                '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
              ),
            ),
            'FixedResponseConfig?': type(FixedResponseActionConfigSchema).and(
              type('unknown').describe(
                '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
              ),
            ),
            'ForwardConfig?': type(
              type({
                'TargetGroups?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'TargetGroupArn?': type(TargetGroupArnSchema).and(
                          type('unknown').describe(
                            'The Amazon Resource Name (ARN) of the target group.',
                          ),
                        ),
                        'Weight?': type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        ).and(type('unknown').describe('The weight. The range is 0 to 999.')),
                      }).describe(
                        'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                      ),
                    ).array(),
                  ),
                ).and(
                  type('unknown').describe(
                    'The target groups. For Network Load Balancers, you can specify a single target group.',
                  ),
                ),
                'TargetGroupStickinessConfig?': type(
                  type({
                    'Enabled?': type(
                      type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                    ).and(
                      type('unknown').describe(
                        'Indicates whether target group stickiness is enabled.',
                      ),
                    ),
                    'DurationSeconds?': type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).and(
                      type('unknown').describe(
                        'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                      ),
                    ),
                  }).describe('Information about the target group stickiness for a rule.'),
                ).and(type('unknown').describe('The target group stickiness for the rule.')),
              }).describe('Information about a forward action.'),
            ).and(
              type('unknown').describe(
                'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
              ),
            ),
          }).describe(
            '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
          ),
        ).array(),
      ),
      Action: "'ModifyRule'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyRuleHandler = defineHandler({
  query: { '~standard': type({ Action: "'ModifyRule'", Version: "'2015-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyTargetGroupHandler = defineHandler({
  query: {
    '~standard': type({
      TargetGroupArn: 'string',
      'HealthCheckProtocol?': "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
      'HealthCheckPort?': 'string',
      'HealthCheckPath?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'HealthCheckEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'HealthCheckIntervalSeconds?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 300'),
      'HealthCheckTimeoutSeconds?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 120'),
      'HealthyThresholdCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 10'),
      'UnhealthyThresholdCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 10'),
      'Matcher?': type({
        'HttpCode?': type(HttpCodeSchema).and(
          type('unknown').describe(
            '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
          ),
        ),
        'GrpcCode?': type(GrpcCodeSchema).and(
          type('unknown').describe(
            'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
          ),
        ),
      }).describe(
        'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
      ),
      Action: "'ModifyTargetGroup'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyTargetGroupHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyTargetGroup'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionModifyTargetGroupAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      TargetGroupArn: 'string',
      Attributes: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TargetGroupAttributeSchema).array(),
      ),
      Action: "'ModifyTargetGroupAttributes'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionModifyTargetGroupAttributesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'ModifyTargetGroupAttributes'", Version: "'2015-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRegisterTargetsHandler = defineHandler({
  query: {
    '~standard': type({
      TargetGroupArn: 'string',
      Targets: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            Id: type(TargetIdSchema).and(
              type('unknown').describe(
                'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
              ),
            ),
            'Port?': type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 65535'),
            ).and(
              type('unknown').describe(
                'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
              ),
            ),
            'AvailabilityZone?': type(ZoneNameSchema).and(
              type('unknown').describe(
                '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
              ),
            ),
          }).describe('Information about a target.'),
        ).array(),
      ),
      Action: "'RegisterTargets'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRegisterTargetsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RegisterTargets'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRemoveListenerCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      ListenerArn: 'string',
      Certificates: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'CertificateArn?': type(CertificateArnSchema).and(
              type('unknown').describe('The Amazon Resource Name (ARN) of the certificate.'),
            ),
            'IsDefault?': type(
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ).and(
              type('unknown').describe(
                'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
              ),
            ),
          }).describe('Information about an SSL server certificate.'),
        ).array(),
      ),
      Action: "'RemoveListenerCertificates'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRemoveListenerCertificatesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'RemoveListenerCertificates'", Version: "'2015-12-01'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionRemoveTagsHandler = defineHandler({
  query: {
    '~standard': type({
      ResourceArns: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceArnSchema).array(),
      ),
      TagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
      Action: "'RemoveTags'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionRemoveTagsHandler = defineHandler({
  query: { '~standard': type({ Action: "'RemoveTags'", Version: "'2015-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetIpAddressTypeHandler = defineHandler({
  query: {
    '~standard': type({
      LoadBalancerArn: 'string',
      IpAddressType: "'ipv4' | 'dualstack'",
      Action: "'SetIpAddressType'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetIpAddressTypeHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetIpAddressType'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetRulePrioritiesHandler = defineHandler({
  query: {
    '~standard': type({
      RulePriorities: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'RuleArn?': type(RuleArnSchema).and(
              type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
            ),
            'Priority?': type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 50000'),
            ).and(type('unknown').describe('The rule priority.')),
          }).describe('Information about the priorities for the rules for a listener.'),
        ).array(),
      ),
      Action: "'SetRulePriorities'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetRulePrioritiesHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetRulePriorities'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetSecurityGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      LoadBalancerArn: 'string',
      SecurityGroups: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SecurityGroupIdSchema).array(),
      ),
      Action: "'SetSecurityGroups'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetSecurityGroupsHandler = defineHandler({
  query: {
    '~standard': type({ Action: "'SetSecurityGroups'", Version: "'2015-12-01'" })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getActionSetSubnetsHandler = defineHandler({
  query: {
    '~standard': type({
      LoadBalancerArn: 'string',
      'Subnets?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubnetIdSchema).array(),
      ),
      'SubnetMappings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubnetMappingSchema).array(),
      ),
      'IpAddressType?': "'ipv4' | 'dualstack'",
      Action: "'SetSubnets'",
      Version: "'2015-12-01'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postActionSetSubnetsHandler = defineHandler({
  query: { '~standard': type({ Action: "'SetSubnets'", Version: "'2015-12-01'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
