import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CertificateArnSchema = type('string').configure({ ref: 'CertificateArn' })

export type CertificateArn = typeof CertificateArnSchema.infer

export const DefaultSchema = type('boolean').configure({ ref: 'Default' })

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
})
  .describe('Information about an SSL server certificate.')
  .configure({ ref: 'Certificate' })

export type Certificate = typeof CertificateSchema.infer

export const CertificateListSchema = type(CertificateSchema)
  .array()
  .configure({ ref: 'CertificateList' })

export type CertificateList = typeof CertificateListSchema.infer

export const AddListenerCertificatesOutputSchema = type({
  'Certificates?': type(CertificateListSchema).and(
    type('unknown').describe('Information about the certificates in the certificate list.'),
  ),
}).configure({ ref: 'AddListenerCertificatesOutput' })

export type AddListenerCertificatesOutput = typeof AddListenerCertificatesOutputSchema.infer

export const ListenerNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ListenerNotFoundException',
})

export type ListenerNotFoundException = typeof ListenerNotFoundExceptionSchema.infer

export const TooManyCertificatesExceptionSchema = type('unknown').configure({
  ref: 'TooManyCertificatesException',
})

export type TooManyCertificatesException = typeof TooManyCertificatesExceptionSchema.infer

export const CertificateNotFoundExceptionSchema = type('unknown').configure({
  ref: 'CertificateNotFoundException',
})

export type CertificateNotFoundException = typeof CertificateNotFoundExceptionSchema.infer

export const AddTagsOutputSchema = type({}).configure({ ref: 'AddTagsOutput' })

export type AddTagsOutput = typeof AddTagsOutputSchema.infer

export const ResourceArnSchema = type('string').configure({ ref: 'ResourceArn' })

export type ResourceArn = typeof ResourceArnSchema.infer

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

export const DuplicateTagKeysExceptionSchema = type('unknown').configure({
  ref: 'DuplicateTagKeysException',
})

export type DuplicateTagKeysException = typeof DuplicateTagKeysExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown').configure({ ref: 'TooManyTagsException' })

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const LoadBalancerNotFoundExceptionSchema = type('unknown').configure({
  ref: 'LoadBalancerNotFoundException',
})

export type LoadBalancerNotFoundException = typeof LoadBalancerNotFoundExceptionSchema.infer

export const TargetGroupNotFoundExceptionSchema = type('unknown').configure({
  ref: 'TargetGroupNotFoundException',
})

export type TargetGroupNotFoundException = typeof TargetGroupNotFoundExceptionSchema.infer

export const RuleNotFoundExceptionSchema = type('unknown').configure({
  ref: 'RuleNotFoundException',
})

export type RuleNotFoundException = typeof RuleNotFoundExceptionSchema.infer

export const ListenerArnSchema = type('string').configure({ ref: 'ListenerArn' })

export type ListenerArn = typeof ListenerArnSchema.infer

export const LoadBalancerArnSchema = type('string').configure({ ref: 'LoadBalancerArn' })

export type LoadBalancerArn = typeof LoadBalancerArnSchema.infer

export const PortSchema = type('number.integer >= 1 & number.integer <= 65535').configure({
  ref: 'Port',
})

export type Port = typeof PortSchema.infer

export const ProtocolEnumSchema = type(
  "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
).configure({ ref: 'ProtocolEnum' })

export type ProtocolEnum = typeof ProtocolEnumSchema.infer

export const SslPolicyNameSchema = type('string').configure({ ref: 'SslPolicyName' })

export type SslPolicyName = typeof SslPolicyNameSchema.infer

export const ActionTypeEnumSchema = type(
  "'forward' | 'authenticate-oidc' | 'authenticate-cognito' | 'redirect' | 'fixed-response'",
).configure({ ref: 'ActionTypeEnum' })

export type ActionTypeEnum = typeof ActionTypeEnumSchema.infer

export const TargetGroupArnSchema = type('string').configure({ ref: 'TargetGroupArn' })

export type TargetGroupArn = typeof TargetGroupArnSchema.infer

export const AuthenticateOidcActionIssuerSchema = type('string').configure({
  ref: 'AuthenticateOidcActionIssuer',
})

export type AuthenticateOidcActionIssuer = typeof AuthenticateOidcActionIssuerSchema.infer

export const AuthenticateOidcActionAuthorizationEndpointSchema = type('string').configure({
  ref: 'AuthenticateOidcActionAuthorizationEndpoint',
})

export type AuthenticateOidcActionAuthorizationEndpoint =
  typeof AuthenticateOidcActionAuthorizationEndpointSchema.infer

export const AuthenticateOidcActionTokenEndpointSchema = type('string').configure({
  ref: 'AuthenticateOidcActionTokenEndpoint',
})

export type AuthenticateOidcActionTokenEndpoint =
  typeof AuthenticateOidcActionTokenEndpointSchema.infer

export const AuthenticateOidcActionUserInfoEndpointSchema = type('string').configure({
  ref: 'AuthenticateOidcActionUserInfoEndpoint',
})

export type AuthenticateOidcActionUserInfoEndpoint =
  typeof AuthenticateOidcActionUserInfoEndpointSchema.infer

export const AuthenticateOidcActionClientIdSchema = type('string').configure({
  ref: 'AuthenticateOidcActionClientId',
})

export type AuthenticateOidcActionClientId = typeof AuthenticateOidcActionClientIdSchema.infer

export const AuthenticateOidcActionClientSecretSchema = type('string').configure({
  ref: 'AuthenticateOidcActionClientSecret',
})

export type AuthenticateOidcActionClientSecret =
  typeof AuthenticateOidcActionClientSecretSchema.infer

export const AuthenticateOidcActionSessionCookieNameSchema = type('string').configure({
  ref: 'AuthenticateOidcActionSessionCookieName',
})

export type AuthenticateOidcActionSessionCookieName =
  typeof AuthenticateOidcActionSessionCookieNameSchema.infer

export const AuthenticateOidcActionScopeSchema = type('string').configure({
  ref: 'AuthenticateOidcActionScope',
})

export type AuthenticateOidcActionScope = typeof AuthenticateOidcActionScopeSchema.infer

export const AuthenticateOidcActionSessionTimeoutSchema = type('number.integer').configure({
  ref: 'AuthenticateOidcActionSessionTimeout',
})

export type AuthenticateOidcActionSessionTimeout =
  typeof AuthenticateOidcActionSessionTimeoutSchema.infer

export const AuthenticateOidcActionAuthenticationRequestParamValueSchema = type('string').configure(
  { ref: 'AuthenticateOidcActionAuthenticationRequestParamValue' },
)

export type AuthenticateOidcActionAuthenticationRequestParamValue =
  typeof AuthenticateOidcActionAuthenticationRequestParamValueSchema.infer

export const AuthenticateOidcActionAuthenticationRequestExtraParamsSchema = type({
  '[string]': AuthenticateOidcActionAuthenticationRequestParamValueSchema,
}).configure({ ref: 'AuthenticateOidcActionAuthenticationRequestExtraParams' })

export type AuthenticateOidcActionAuthenticationRequestExtraParams =
  typeof AuthenticateOidcActionAuthenticationRequestExtraParamsSchema.infer

export const AuthenticateOidcActionConditionalBehaviorEnumSchema = type(
  "'deny' | 'allow' | 'authenticate'",
).configure({ ref: 'AuthenticateOidcActionConditionalBehaviorEnum' })

export type AuthenticateOidcActionConditionalBehaviorEnum =
  typeof AuthenticateOidcActionConditionalBehaviorEnumSchema.infer

export const AuthenticateOidcActionUseExistingClientSecretSchema = type('boolean').configure({
  ref: 'AuthenticateOidcActionUseExistingClientSecret',
})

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
})
  .describe(
    'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
  )
  .configure({ ref: 'AuthenticateOidcActionConfig' })

export type AuthenticateOidcActionConfig = typeof AuthenticateOidcActionConfigSchema.infer

export const AuthenticateCognitoActionUserPoolArnSchema = type('string').configure({
  ref: 'AuthenticateCognitoActionUserPoolArn',
})

export type AuthenticateCognitoActionUserPoolArn =
  typeof AuthenticateCognitoActionUserPoolArnSchema.infer

export const AuthenticateCognitoActionUserPoolClientIdSchema = type('string').configure({
  ref: 'AuthenticateCognitoActionUserPoolClientId',
})

export type AuthenticateCognitoActionUserPoolClientId =
  typeof AuthenticateCognitoActionUserPoolClientIdSchema.infer

export const AuthenticateCognitoActionUserPoolDomainSchema = type('string').configure({
  ref: 'AuthenticateCognitoActionUserPoolDomain',
})

export type AuthenticateCognitoActionUserPoolDomain =
  typeof AuthenticateCognitoActionUserPoolDomainSchema.infer

export const AuthenticateCognitoActionSessionCookieNameSchema = type('string').configure({
  ref: 'AuthenticateCognitoActionSessionCookieName',
})

export type AuthenticateCognitoActionSessionCookieName =
  typeof AuthenticateCognitoActionSessionCookieNameSchema.infer

export const AuthenticateCognitoActionScopeSchema = type('string').configure({
  ref: 'AuthenticateCognitoActionScope',
})

export type AuthenticateCognitoActionScope = typeof AuthenticateCognitoActionScopeSchema.infer

export const AuthenticateCognitoActionSessionTimeoutSchema = type('number.integer').configure({
  ref: 'AuthenticateCognitoActionSessionTimeout',
})

export type AuthenticateCognitoActionSessionTimeout =
  typeof AuthenticateCognitoActionSessionTimeoutSchema.infer

export const AuthenticateCognitoActionAuthenticationRequestParamValueSchema = type(
  'string',
).configure({ ref: 'AuthenticateCognitoActionAuthenticationRequestParamValue' })

export type AuthenticateCognitoActionAuthenticationRequestParamValue =
  typeof AuthenticateCognitoActionAuthenticationRequestParamValueSchema.infer

export const AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema = type({
  '[string]': AuthenticateCognitoActionAuthenticationRequestParamValueSchema,
}).configure({ ref: 'AuthenticateCognitoActionAuthenticationRequestExtraParams' })

export type AuthenticateCognitoActionAuthenticationRequestExtraParams =
  typeof AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema.infer

export const AuthenticateCognitoActionConditionalBehaviorEnumSchema = type(
  "'deny' | 'allow' | 'authenticate'",
).configure({ ref: 'AuthenticateCognitoActionConditionalBehaviorEnum' })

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
})
  .describe('Request parameters to use when integrating with Amazon Cognito to authenticate users.')
  .configure({ ref: 'AuthenticateCognitoActionConfig' })

export type AuthenticateCognitoActionConfig = typeof AuthenticateCognitoActionConfigSchema.infer

export const ActionOrderSchema = type('number.integer >= 1 & number.integer <= 50000').configure({
  ref: 'ActionOrder',
})

export type ActionOrder = typeof ActionOrderSchema.infer

export const RedirectActionProtocolSchema = type('string')
  .and(/^(HTTPS?|#\{protocol\})$/)
  .configure({ ref: 'RedirectActionProtocol' })

export type RedirectActionProtocol = typeof RedirectActionProtocolSchema.infer

export const RedirectActionPortSchema = type('string').configure({ ref: 'RedirectActionPort' })

export type RedirectActionPort = typeof RedirectActionPortSchema.infer

export const RedirectActionHostSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'RedirectActionHost' })

export type RedirectActionHost = typeof RedirectActionHostSchema.infer

export const RedirectActionPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'RedirectActionPath' })

export type RedirectActionPath = typeof RedirectActionPathSchema.infer

export const RedirectActionQuerySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'RedirectActionQuery' })

export type RedirectActionQuery = typeof RedirectActionQuerySchema.infer

export const RedirectActionStatusCodeEnumSchema = type("'HTTP_301' | 'HTTP_302'").configure({
  ref: 'RedirectActionStatusCodeEnum',
})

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
})
  .describe(
    '<p>Information about a redirect action.</p> <p>A URI consists of the following components: protocol://hostname:port/path?query. You must modify at least one of the following components to avoid a redirect loop: protocol, hostname, port, or path. Any components that you do not modify retain their original values.</p> <p>You can reuse URI components using the following reserved keywords:</p> <ul> <li> <p>#{protocol}</p> </li> <li> <p>#{host}</p> </li> <li> <p>#{port}</p> </li> <li> <p>#{path} (the leading "/" is removed)</p> </li> <li> <p>#{query}</p> </li> </ul> <p>For example, you can change the path to "/new/#{path}", the hostname to "example.#{host}", or the query to "#{query}&amp;value=xyz".</p>',
  )
  .configure({ ref: 'RedirectActionConfig' })

export type RedirectActionConfig = typeof RedirectActionConfigSchema.infer

export const FixedResponseActionMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'FixedResponseActionMessage' })

export type FixedResponseActionMessage = typeof FixedResponseActionMessageSchema.infer

export const FixedResponseActionStatusCodeSchema = type('string')
  .and(/^(2|4|5)\d\d$/)
  .configure({ ref: 'FixedResponseActionStatusCode' })

export type FixedResponseActionStatusCode = typeof FixedResponseActionStatusCodeSchema.infer

export const FixedResponseActionContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'FixedResponseActionContentType' })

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
})
  .describe('Information about an action that returns a custom HTTP response.')
  .configure({ ref: 'FixedResponseActionConfig' })

export type FixedResponseActionConfig = typeof FixedResponseActionConfigSchema.infer

export const TargetGroupWeightSchema = type('number.integer').configure({
  ref: 'TargetGroupWeight',
})

export type TargetGroupWeight = typeof TargetGroupWeightSchema.infer

export const TargetGroupTupleSchema = type({
  'TargetGroupArn?': type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  'Weight?': type(TargetGroupWeightSchema).and(
    type('unknown').describe('The weight. The range is 0 to 999.'),
  ),
})
  .describe(
    'Information about how traffic will be distributed between multiple target groups in a forward rule.',
  )
  .configure({ ref: 'TargetGroupTuple' })

export type TargetGroupTuple = typeof TargetGroupTupleSchema.infer

export const TargetGroupListSchema = type(TargetGroupTupleSchema)
  .array()
  .configure({ ref: 'TargetGroupList' })

export type TargetGroupList = typeof TargetGroupListSchema.infer

export const TargetGroupStickinessEnabledSchema = type('boolean').configure({
  ref: 'TargetGroupStickinessEnabled',
})

export type TargetGroupStickinessEnabled = typeof TargetGroupStickinessEnabledSchema.infer

export const TargetGroupStickinessDurationSecondsSchema = type('number.integer').configure({
  ref: 'TargetGroupStickinessDurationSeconds',
})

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
})
  .describe('Information about the target group stickiness for a rule.')
  .configure({ ref: 'TargetGroupStickinessConfig' })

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
})
  .describe('Information about a forward action.')
  .configure({ ref: 'ForwardActionConfig' })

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
})
  .describe(
    '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
  )
  .configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const ActionsSchema = type(ActionSchema).array().configure({ ref: 'Actions' })

export type Actions = typeof ActionsSchema.infer

export const AlpnPolicyValueSchema = type('string').configure({ ref: 'AlpnPolicyValue' })

export type AlpnPolicyValue = typeof AlpnPolicyValueSchema.infer

export const AlpnPolicyNameSchema = type(AlpnPolicyValueSchema)
  .array()
  .configure({ ref: 'AlpnPolicyName' })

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
})
  .describe('Information about a listener.')
  .configure({ ref: 'Listener' })

export type Listener = typeof ListenerSchema.infer

export const ListenersSchema = type(ListenerSchema).array().configure({ ref: 'Listeners' })

export type Listeners = typeof ListenersSchema.infer

export const CreateListenerOutputSchema = type({
  'Listeners?': type(ListenersSchema).and(
    type('unknown').describe('Information about the listener.'),
  ),
}).configure({ ref: 'CreateListenerOutput' })

export type CreateListenerOutput = typeof CreateListenerOutputSchema.infer

export const DuplicateListenerExceptionSchema = type('unknown').configure({
  ref: 'DuplicateListenerException',
})

export type DuplicateListenerException = typeof DuplicateListenerExceptionSchema.infer

export const TooManyListenersExceptionSchema = type('unknown').configure({
  ref: 'TooManyListenersException',
})

export type TooManyListenersException = typeof TooManyListenersExceptionSchema.infer

export const TargetGroupAssociationLimitExceptionSchema = type('unknown').configure({
  ref: 'TargetGroupAssociationLimitException',
})

export type TargetGroupAssociationLimitException =
  typeof TargetGroupAssociationLimitExceptionSchema.infer

export const InvalidConfigurationRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidConfigurationRequestException',
})

export type InvalidConfigurationRequestException =
  typeof InvalidConfigurationRequestExceptionSchema.infer

export const IncompatibleProtocolsExceptionSchema = type('unknown').configure({
  ref: 'IncompatibleProtocolsException',
})

export type IncompatibleProtocolsException = typeof IncompatibleProtocolsExceptionSchema.infer

export const SSLPolicyNotFoundExceptionSchema = type('unknown').configure({
  ref: 'SSLPolicyNotFoundException',
})

export type SSLPolicyNotFoundException = typeof SSLPolicyNotFoundExceptionSchema.infer

export const UnsupportedProtocolExceptionSchema = type('unknown').configure({
  ref: 'UnsupportedProtocolException',
})

export type UnsupportedProtocolException = typeof UnsupportedProtocolExceptionSchema.infer

export const TooManyRegistrationsForTargetIdExceptionSchema = type('unknown').configure({
  ref: 'TooManyRegistrationsForTargetIdException',
})

export type TooManyRegistrationsForTargetIdException =
  typeof TooManyRegistrationsForTargetIdExceptionSchema.infer

export const TooManyTargetsExceptionSchema = type('unknown').configure({
  ref: 'TooManyTargetsException',
})

export type TooManyTargetsException = typeof TooManyTargetsExceptionSchema.infer

export const TooManyActionsExceptionSchema = type('unknown').configure({
  ref: 'TooManyActionsException',
})

export type TooManyActionsException = typeof TooManyActionsExceptionSchema.infer

export const InvalidLoadBalancerActionExceptionSchema = type('unknown').configure({
  ref: 'InvalidLoadBalancerActionException',
})

export type InvalidLoadBalancerActionException =
  typeof InvalidLoadBalancerActionExceptionSchema.infer

export const TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema = type('unknown').configure({
  ref: 'TooManyUniqueTargetGroupsPerLoadBalancerException',
})

export type TooManyUniqueTargetGroupsPerLoadBalancerException =
  typeof TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema.infer

export const ALPNPolicyNotSupportedExceptionSchema = type('unknown').configure({
  ref: 'ALPNPolicyNotSupportedException',
})

export type ALPNPolicyNotSupportedException = typeof ALPNPolicyNotSupportedExceptionSchema.infer

export const DNSNameSchema = type('string').configure({ ref: 'DNSName' })

export type DNSName = typeof DNSNameSchema.infer

export const CanonicalHostedZoneIdSchema = type('string').configure({
  ref: 'CanonicalHostedZoneId',
})

export type CanonicalHostedZoneId = typeof CanonicalHostedZoneIdSchema.infer

export const CreatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreatedTime' })

export type CreatedTime = typeof CreatedTimeSchema.infer

export const LoadBalancerNameSchema = type('string').configure({ ref: 'LoadBalancerName' })

export type LoadBalancerName = typeof LoadBalancerNameSchema.infer

export const LoadBalancerSchemeEnumSchema = type("'internet-facing' | 'internal'").configure({
  ref: 'LoadBalancerSchemeEnum',
})

export type LoadBalancerSchemeEnum = typeof LoadBalancerSchemeEnumSchema.infer

export const VpcIdSchema = type('string').configure({ ref: 'VpcId' })

export type VpcId = typeof VpcIdSchema.infer

export const LoadBalancerStateEnumSchema = type(
  "'active' | 'provisioning' | 'active_impaired' | 'failed'",
).configure({ ref: 'LoadBalancerStateEnum' })

export type LoadBalancerStateEnum = typeof LoadBalancerStateEnumSchema.infer

export const StateReasonSchema = type('string').configure({ ref: 'StateReason' })

export type StateReason = typeof StateReasonSchema.infer

export const LoadBalancerStateSchema = type({
  'Code?': type(LoadBalancerStateEnumSchema).and(
    type('unknown').describe(
      'The state code. The initial state of the load balancer is <code>provisioning</code>. After the load balancer is fully set up and ready to route traffic, its state is <code>active</code>. If load balancer is routing traffic but does not have the resources it needs to scale, its state is<code>active_impaired</code>. If the load balancer could not be set up, its state is <code>failed</code>.',
    ),
  ),
  'Reason?': type(StateReasonSchema).and(type('unknown').describe('A description of the state.')),
})
  .describe('Information about the state of the load balancer.')
  .configure({ ref: 'LoadBalancerState' })

export type LoadBalancerState = typeof LoadBalancerStateSchema.infer

export const LoadBalancerTypeEnumSchema = type("'application' | 'network' | 'gateway'").configure({
  ref: 'LoadBalancerTypeEnum',
})

export type LoadBalancerTypeEnum = typeof LoadBalancerTypeEnumSchema.infer

export const ZoneNameSchema = type('string').configure({ ref: 'ZoneName' })

export type ZoneName = typeof ZoneNameSchema.infer

export const SubnetIdSchema = type('string').configure({ ref: 'SubnetId' })

export type SubnetId = typeof SubnetIdSchema.infer

export const OutpostIdSchema = type('string').configure({ ref: 'OutpostId' })

export type OutpostId = typeof OutpostIdSchema.infer

export const IpAddressSchema = type('string').configure({ ref: 'IpAddress' })

export type IpAddress = typeof IpAddressSchema.infer

export const AllocationIdSchema = type('string').configure({ ref: 'AllocationId' })

export type AllocationId = typeof AllocationIdSchema.infer

export const PrivateIPv4AddressSchema = type('string').configure({ ref: 'PrivateIPv4Address' })

export type PrivateIPv4Address = typeof PrivateIPv4AddressSchema.infer

export const IPv6AddressSchema = type('string').configure({ ref: 'IPv6Address' })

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
})
  .describe('Information about a static IP address for a load balancer.')
  .configure({ ref: 'LoadBalancerAddress' })

export type LoadBalancerAddress = typeof LoadBalancerAddressSchema.infer

export const LoadBalancerAddressesSchema = type(LoadBalancerAddressSchema)
  .array()
  .configure({ ref: 'LoadBalancerAddresses' })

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
})
  .describe('Information about an Availability Zone.')
  .configure({ ref: 'AvailabilityZone' })

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const AvailabilityZonesSchema = type(AvailabilityZoneSchema)
  .array()
  .configure({ ref: 'AvailabilityZones' })

export type AvailabilityZones = typeof AvailabilityZonesSchema.infer

export const SecurityGroupIdSchema = type('string').configure({ ref: 'SecurityGroupId' })

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupsSchema = type(SecurityGroupIdSchema)
  .array()
  .configure({ ref: 'SecurityGroups' })

export type SecurityGroups = typeof SecurityGroupsSchema.infer

export const IpAddressTypeSchema = type("'ipv4' | 'dualstack'").configure({ ref: 'IpAddressType' })

export type IpAddressType = typeof IpAddressTypeSchema.infer

export const CustomerOwnedIpv4PoolSchema = type('string')
  .and(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'CustomerOwnedIpv4Pool' })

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
})
  .describe('Information about a load balancer.')
  .configure({ ref: 'LoadBalancer' })

export type LoadBalancer = typeof LoadBalancerSchema.infer

export const LoadBalancersSchema = type(LoadBalancerSchema)
  .array()
  .configure({ ref: 'LoadBalancers' })

export type LoadBalancers = typeof LoadBalancersSchema.infer

export const CreateLoadBalancerOutputSchema = type({
  'LoadBalancers?': type(LoadBalancersSchema).and(
    type('unknown').describe('Information about the load balancer.'),
  ),
}).configure({ ref: 'CreateLoadBalancerOutput' })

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
})
  .describe('Information about a subnet mapping.')
  .configure({ ref: 'SubnetMapping' })

export type SubnetMapping = typeof SubnetMappingSchema.infer

export const DuplicateLoadBalancerNameExceptionSchema = type('unknown').configure({
  ref: 'DuplicateLoadBalancerNameException',
})

export type DuplicateLoadBalancerNameException =
  typeof DuplicateLoadBalancerNameExceptionSchema.infer

export const TooManyLoadBalancersExceptionSchema = type('unknown').configure({
  ref: 'TooManyLoadBalancersException',
})

export type TooManyLoadBalancersException = typeof TooManyLoadBalancersExceptionSchema.infer

export const SubnetNotFoundExceptionSchema = type('unknown').configure({
  ref: 'SubnetNotFoundException',
})

export type SubnetNotFoundException = typeof SubnetNotFoundExceptionSchema.infer

export const InvalidSubnetExceptionSchema = type('unknown').configure({
  ref: 'InvalidSubnetException',
})

export type InvalidSubnetException = typeof InvalidSubnetExceptionSchema.infer

export const InvalidSecurityGroupExceptionSchema = type('unknown').configure({
  ref: 'InvalidSecurityGroupException',
})

export type InvalidSecurityGroupException = typeof InvalidSecurityGroupExceptionSchema.infer

export const InvalidSchemeExceptionSchema = type('unknown').configure({
  ref: 'InvalidSchemeException',
})

export type InvalidSchemeException = typeof InvalidSchemeExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown').configure({
  ref: 'ResourceInUseException',
})

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const AllocationIdNotFoundExceptionSchema = type('unknown').configure({
  ref: 'AllocationIdNotFoundException',
})

export type AllocationIdNotFoundException = typeof AllocationIdNotFoundExceptionSchema.infer

export const AvailabilityZoneNotSupportedExceptionSchema = type('unknown').configure({
  ref: 'AvailabilityZoneNotSupportedException',
})

export type AvailabilityZoneNotSupportedException =
  typeof AvailabilityZoneNotSupportedExceptionSchema.infer

export const OperationNotPermittedExceptionSchema = type('unknown').configure({
  ref: 'OperationNotPermittedException',
})

export type OperationNotPermittedException = typeof OperationNotPermittedExceptionSchema.infer

export const RuleArnSchema = type('string').configure({ ref: 'RuleArn' })

export type RuleArn = typeof RuleArnSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const ConditionFieldNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ConditionFieldName' })

export type ConditionFieldName = typeof ConditionFieldNameSchema.infer

export const StringValueSchema = type('string').configure({ ref: 'StringValue' })

export type StringValue = typeof StringValueSchema.infer

export const ListOfStringSchema = type(StringValueSchema).array().configure({ ref: 'ListOfString' })

export type ListOfString = typeof ListOfStringSchema.infer

export const HostHeaderConditionConfigSchema = type({
  'Values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
    ),
  ),
})
  .describe('Information about a host header condition.')
  .configure({ ref: 'HostHeaderConditionConfig' })

export type HostHeaderConditionConfig = typeof HostHeaderConditionConfigSchema.infer

export const PathPatternConditionConfigSchema = type({
  'Values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
    ),
  ),
})
  .describe('Information about a path pattern condition.')
  .configure({ ref: 'PathPatternConditionConfig' })

export type PathPatternConditionConfig = typeof PathPatternConditionConfigSchema.infer

export const HttpHeaderConditionNameSchema = type('string').configure({
  ref: 'HttpHeaderConditionName',
})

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
})
  .describe(
    '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
  )
  .configure({ ref: 'HttpHeaderConditionConfig' })

export type HttpHeaderConditionConfig = typeof HttpHeaderConditionConfigSchema.infer

export const QueryStringKeyValuePairSchema = type({
  'Key?': type(StringValueSchema).and(type('unknown').describe('The key. You can omit the key.')),
  'Value?': type(StringValueSchema).and(type('unknown').describe('The value.')),
})
  .describe('Information about a key/value pair.')
  .configure({ ref: 'QueryStringKeyValuePair' })

export type QueryStringKeyValuePair = typeof QueryStringKeyValuePairSchema.infer

export const QueryStringKeyValuePairListSchema = type(QueryStringKeyValuePairSchema)
  .array()
  .configure({ ref: 'QueryStringKeyValuePairList' })

export type QueryStringKeyValuePairList = typeof QueryStringKeyValuePairListSchema.infer

export const QueryStringConditionConfigSchema = type({
  'Values?': type(QueryStringKeyValuePairListSchema).and(
    type('unknown').describe(
      "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
    ),
  ),
})
  .describe(
    "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
  )
  .configure({ ref: 'QueryStringConditionConfig' })

export type QueryStringConditionConfig = typeof QueryStringConditionConfigSchema.infer

export const HttpRequestMethodConditionConfigSchema = type({
  'Values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
    ),
  ),
})
  .describe(
    '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
  )
  .configure({ ref: 'HttpRequestMethodConditionConfig' })

export type HttpRequestMethodConditionConfig = typeof HttpRequestMethodConditionConfigSchema.infer

export const SourceIpConditionConfigSchema = type({
  'Values?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
    ),
  ),
})
  .describe(
    '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
  )
  .configure({ ref: 'SourceIpConditionConfig' })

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
})
  .describe(
    '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
  )
  .configure({ ref: 'RuleCondition' })

export type RuleCondition = typeof RuleConditionSchema.infer

export const RuleConditionListSchema = type(RuleConditionSchema)
  .array()
  .configure({ ref: 'RuleConditionList' })

export type RuleConditionList = typeof RuleConditionListSchema.infer

export const IsDefaultSchema = type('boolean').configure({ ref: 'IsDefault' })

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
})
  .describe('Information about a rule.')
  .configure({ ref: 'Rule' })

export type Rule = typeof RuleSchema.infer

export const RulesSchema = type(RuleSchema).array().configure({ ref: 'Rules' })

export type Rules = typeof RulesSchema.infer

export const CreateRuleOutputSchema = type({
  'Rules?': type(RulesSchema).and(type('unknown').describe('Information about the rule.')),
}).configure({ ref: 'CreateRuleOutput' })

export type CreateRuleOutput = typeof CreateRuleOutputSchema.infer

export const PriorityInUseExceptionSchema = type('unknown').configure({
  ref: 'PriorityInUseException',
})

export type PriorityInUseException = typeof PriorityInUseExceptionSchema.infer

export const TooManyTargetGroupsExceptionSchema = type('unknown').configure({
  ref: 'TooManyTargetGroupsException',
})

export type TooManyTargetGroupsException = typeof TooManyTargetGroupsExceptionSchema.infer

export const TooManyRulesExceptionSchema = type('unknown').configure({
  ref: 'TooManyRulesException',
})

export type TooManyRulesException = typeof TooManyRulesExceptionSchema.infer

export const TargetGroupNameSchema = type('string').configure({ ref: 'TargetGroupName' })

export type TargetGroupName = typeof TargetGroupNameSchema.infer

export const HealthCheckPortSchema = type('string').configure({ ref: 'HealthCheckPort' })

export type HealthCheckPort = typeof HealthCheckPortSchema.infer

export const HealthCheckEnabledSchema = type('boolean').configure({ ref: 'HealthCheckEnabled' })

export type HealthCheckEnabled = typeof HealthCheckEnabledSchema.infer

export const HealthCheckIntervalSecondsSchema = type(
  'number.integer >= 5 & number.integer <= 300',
).configure({ ref: 'HealthCheckIntervalSeconds' })

export type HealthCheckIntervalSeconds = typeof HealthCheckIntervalSecondsSchema.infer

export const HealthCheckTimeoutSecondsSchema = type(
  'number.integer >= 2 & number.integer <= 120',
).configure({ ref: 'HealthCheckTimeoutSeconds' })

export type HealthCheckTimeoutSeconds = typeof HealthCheckTimeoutSecondsSchema.infer

export const HealthCheckThresholdCountSchema = type(
  'number.integer >= 2 & number.integer <= 10',
).configure({ ref: 'HealthCheckThresholdCount' })

export type HealthCheckThresholdCount = typeof HealthCheckThresholdCountSchema.infer

export const PathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Path' })

export type Path = typeof PathSchema.infer

export const HttpCodeSchema = type('string').configure({ ref: 'HttpCode' })

export type HttpCode = typeof HttpCodeSchema.infer

export const GrpcCodeSchema = type('string').configure({ ref: 'GrpcCode' })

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
})
  .describe(
    'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
  )
  .configure({ ref: 'Matcher' })

export type Matcher = typeof MatcherSchema.infer

export const LoadBalancerArnsSchema = type(LoadBalancerArnSchema)
  .array()
  .configure({ ref: 'LoadBalancerArns' })

export type LoadBalancerArns = typeof LoadBalancerArnsSchema.infer

export const TargetTypeEnumSchema = type("'instance' | 'ip' | 'lambda' | 'alb'").configure({
  ref: 'TargetTypeEnum',
})

export type TargetTypeEnum = typeof TargetTypeEnumSchema.infer

export const ProtocolVersionSchema = type('string').configure({ ref: 'ProtocolVersion' })

export type ProtocolVersion = typeof ProtocolVersionSchema.infer

export const TargetGroupIpAddressTypeEnumSchema = type("'ipv4' | 'ipv6'").configure({
  ref: 'TargetGroupIpAddressTypeEnum',
})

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
})
  .describe('Information about a target group.')
  .configure({ ref: 'TargetGroup' })

export type TargetGroup = typeof TargetGroupSchema.infer

export const TargetGroupsSchema = type(TargetGroupSchema).array().configure({ ref: 'TargetGroups' })

export type TargetGroups = typeof TargetGroupsSchema.infer

export const CreateTargetGroupOutputSchema = type({
  'TargetGroups?': type(TargetGroupsSchema).and(
    type('unknown').describe('Information about the target group.'),
  ),
}).configure({ ref: 'CreateTargetGroupOutput' })

export type CreateTargetGroupOutput = typeof CreateTargetGroupOutputSchema.infer

export const DuplicateTargetGroupNameExceptionSchema = type('unknown').configure({
  ref: 'DuplicateTargetGroupNameException',
})

export type DuplicateTargetGroupNameException = typeof DuplicateTargetGroupNameExceptionSchema.infer

export const DeleteListenerOutputSchema = type({}).configure({ ref: 'DeleteListenerOutput' })

export type DeleteListenerOutput = typeof DeleteListenerOutputSchema.infer

export const DeleteLoadBalancerOutputSchema = type({}).configure({
  ref: 'DeleteLoadBalancerOutput',
})

export type DeleteLoadBalancerOutput = typeof DeleteLoadBalancerOutputSchema.infer

export const DeleteRuleOutputSchema = type({}).configure({ ref: 'DeleteRuleOutput' })

export type DeleteRuleOutput = typeof DeleteRuleOutputSchema.infer

export const DeleteTargetGroupOutputSchema = type({}).configure({ ref: 'DeleteTargetGroupOutput' })

export type DeleteTargetGroupOutput = typeof DeleteTargetGroupOutputSchema.infer

export const DeregisterTargetsOutputSchema = type({}).configure({ ref: 'DeregisterTargetsOutput' })

export type DeregisterTargetsOutput = typeof DeregisterTargetsOutputSchema.infer

export const TargetIdSchema = type('string').configure({ ref: 'TargetId' })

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
})
  .describe('Information about a target.')
  .configure({ ref: 'TargetDescription' })

export type TargetDescription = typeof TargetDescriptionSchema.infer

export const InvalidTargetExceptionSchema = type('unknown').configure({
  ref: 'InvalidTargetException',
})

export type InvalidTargetException = typeof InvalidTargetExceptionSchema.infer

export const NameSchema = type('string').configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const MaxSchema = type('string').configure({ ref: 'Max' })

export type Max = typeof MaxSchema.infer

export const LimitSchema = type({
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the limit. The possible values are:</p> <ul> <li> <p>application-load-balancers</p> </li> <li> <p>condition-values-per-alb-rule</p> </li> <li> <p>condition-wildcards-per-alb-rule</p> </li> <li> <p>gateway-load-balancers</p> </li> <li> <p>gateway-load-balancers-per-vpc</p> </li> <li> <p>geneve-target-groups</p> </li> <li> <p>listeners-per-application-load-balancer</p> </li> <li> <p>listeners-per-network-load-balancer</p> </li> <li> <p>network-load-balancers</p> </li> <li> <p>rules-per-application-load-balancer</p> </li> <li> <p>target-groups</p> </li> <li> <p>target-groups-per-action-on-application-load-balancer</p> </li> <li> <p>target-groups-per-action-on-network-load-balancer</p> </li> <li> <p>target-groups-per-application-load-balancer</p> </li> <li> <p>targets-per-application-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-gateway-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-network-load-balancer</p> </li> <li> <p>targets-per-network-load-balancer</p> </li> </ul>',
    ),
  ),
  'Max?': type(MaxSchema).and(type('unknown').describe('The maximum value of the limit.')),
})
  .describe(
    'Information about an Elastic Load Balancing resource limit for your Amazon Web Services account.',
  )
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
      'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
    ),
  ),
}).configure({ ref: 'DescribeAccountLimitsOutput' })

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
}).configure({ ref: 'DescribeListenerCertificatesOutput' })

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
}).configure({ ref: 'DescribeListenersOutput' })

export type DescribeListenersOutput = typeof DescribeListenersOutputSchema.infer

export const LoadBalancerAttributeKeySchema = type('string')
  .and(/^[a-zA-Z0-9._]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'LoadBalancerAttributeKey' })

export type LoadBalancerAttributeKey = typeof LoadBalancerAttributeKeySchema.infer

export const LoadBalancerAttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'LoadBalancerAttributeValue' })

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
})
  .describe('Information about a load balancer attribute.')
  .configure({ ref: 'LoadBalancerAttribute' })

export type LoadBalancerAttribute = typeof LoadBalancerAttributeSchema.infer

export const LoadBalancerAttributesSchema = type(type(LoadBalancerAttributeSchema).array())
  .and(type('unknown[] <= 20'))
  .configure({ ref: 'LoadBalancerAttributes' })

export type LoadBalancerAttributes = typeof LoadBalancerAttributesSchema.infer

export const DescribeLoadBalancerAttributesOutputSchema = type({
  'Attributes?': type(LoadBalancerAttributesSchema).and(
    type('unknown').describe('Information about the load balancer attributes.'),
  ),
}).configure({ ref: 'DescribeLoadBalancerAttributesOutput' })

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
}).configure({ ref: 'DescribeLoadBalancersOutput' })

export type DescribeLoadBalancersOutput = typeof DescribeLoadBalancersOutputSchema.infer

export const DescribeRulesOutputSchema = type({
  'Rules?': type(RulesSchema).and(type('unknown').describe('Information about the rules.')),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
    ),
  ),
}).configure({ ref: 'DescribeRulesOutput' })

export type DescribeRulesOutput = typeof DescribeRulesOutputSchema.infer

export const SslProtocolSchema = type('string').configure({ ref: 'SslProtocol' })

export type SslProtocol = typeof SslProtocolSchema.infer

export const SslProtocolsSchema = type(SslProtocolSchema).array().configure({ ref: 'SslProtocols' })

export type SslProtocols = typeof SslProtocolsSchema.infer

export const CipherNameSchema = type('string').configure({ ref: 'CipherName' })

export type CipherName = typeof CipherNameSchema.infer

export const CipherPrioritySchema = type('number.integer').configure({ ref: 'CipherPriority' })

export type CipherPriority = typeof CipherPrioritySchema.infer

export const CipherSchema = type({
  'Name?': type(CipherNameSchema).and(type('unknown').describe('The name of the cipher.')),
  'Priority?': type(CipherPrioritySchema).and(
    type('unknown').describe('The priority of the cipher.'),
  ),
})
  .describe('Information about a cipher used in a policy.')
  .configure({ ref: 'Cipher' })

export type Cipher = typeof CipherSchema.infer

export const CiphersSchema = type(CipherSchema).array().configure({ ref: 'Ciphers' })

export type Ciphers = typeof CiphersSchema.infer

export const SslPolicySchema = type({
  'SslProtocols?': type(SslProtocolsSchema).and(type('unknown').describe('The protocols.')),
  'Ciphers?': type(CiphersSchema).and(type('unknown').describe('The ciphers.')),
  'Name?': type(SslPolicyNameSchema).and(type('unknown').describe('The name of the policy.')),
  'SupportedLoadBalancerTypes?': type(ListOfStringSchema).and(
    type('unknown').describe(' The supported load balancers. '),
  ),
})
  .describe('Information about a policy used for SSL negotiation.')
  .configure({ ref: 'SslPolicy' })

export type SslPolicy = typeof SslPolicySchema.infer

export const SslPoliciesSchema = type(SslPolicySchema).array().configure({ ref: 'SslPolicies' })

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
}).configure({ ref: 'DescribeSSLPoliciesOutput' })

export type DescribeSSLPoliciesOutput = typeof DescribeSSLPoliciesOutputSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const TagDescriptionSchema = type({
  'ResourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('Information about the tags.')),
})
  .describe('The tags associated with a resource.')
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
}).configure({ ref: 'DescribeTagsOutput' })

export type DescribeTagsOutput = typeof DescribeTagsOutputSchema.infer

export const TargetGroupAttributeKeySchema = type('string')
  .and(/^[a-zA-Z0-9._]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TargetGroupAttributeKey' })

export type TargetGroupAttributeKey = typeof TargetGroupAttributeKeySchema.infer

export const TargetGroupAttributeValueSchema = type('string').configure({
  ref: 'TargetGroupAttributeValue',
})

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
})
  .describe('Information about a target group attribute.')
  .configure({ ref: 'TargetGroupAttribute' })

export type TargetGroupAttribute = typeof TargetGroupAttributeSchema.infer

export const TargetGroupAttributesSchema = type(TargetGroupAttributeSchema)
  .array()
  .configure({ ref: 'TargetGroupAttributes' })

export type TargetGroupAttributes = typeof TargetGroupAttributesSchema.infer

export const DescribeTargetGroupAttributesOutputSchema = type({
  'Attributes?': type(TargetGroupAttributesSchema).and(
    type('unknown').describe('Information about the target group attributes'),
  ),
}).configure({ ref: 'DescribeTargetGroupAttributesOutput' })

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
}).configure({ ref: 'DescribeTargetGroupsOutput' })

export type DescribeTargetGroupsOutput = typeof DescribeTargetGroupsOutputSchema.infer

export const TargetHealthStateEnumSchema = type(
  "'initial' | 'healthy' | 'unhealthy' | 'unused' | 'draining' | 'unavailable'",
).configure({ ref: 'TargetHealthStateEnum' })

export type TargetHealthStateEnum = typeof TargetHealthStateEnumSchema.infer

export const TargetHealthReasonEnumSchema = type(
  "'Elb.RegistrationInProgress' | 'Elb.InitialHealthChecking' | 'Target.ResponseCodeMismatch' | 'Target.Timeout' | 'Target.FailedHealthChecks' | 'Target.NotRegistered' | 'Target.NotInUse' | 'Target.DeregistrationInProgress' | 'Target.InvalidState' | 'Target.IpUnusable' | 'Target.HealthCheckDisabled' | 'Elb.InternalError'",
).configure({ ref: 'TargetHealthReasonEnum' })

export type TargetHealthReasonEnum = typeof TargetHealthReasonEnumSchema.infer

export const DescriptionSchema = type('string').configure({ ref: 'Description' })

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
})
  .describe('Information about the current health of a target.')
  .configure({ ref: 'TargetHealth' })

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
})
  .describe('Information about the health of a target.')
  .configure({ ref: 'TargetHealthDescription' })

export type TargetHealthDescription = typeof TargetHealthDescriptionSchema.infer

export const TargetHealthDescriptionsSchema = type(TargetHealthDescriptionSchema)
  .array()
  .configure({ ref: 'TargetHealthDescriptions' })

export type TargetHealthDescriptions = typeof TargetHealthDescriptionsSchema.infer

export const DescribeTargetHealthOutputSchema = type({
  'TargetHealthDescriptions?': type(TargetHealthDescriptionsSchema).and(
    type('unknown').describe('Information about the health of the targets.'),
  ),
}).configure({ ref: 'DescribeTargetHealthOutput' })

export type DescribeTargetHealthOutput = typeof DescribeTargetHealthOutputSchema.infer

export const HealthUnavailableExceptionSchema = type('unknown').configure({
  ref: 'HealthUnavailableException',
})

export type HealthUnavailableException = typeof HealthUnavailableExceptionSchema.infer

export const ModifyListenerOutputSchema = type({
  'Listeners?': type(ListenersSchema).and(
    type('unknown').describe('Information about the modified listener.'),
  ),
}).configure({ ref: 'ModifyListenerOutput' })

export type ModifyListenerOutput = typeof ModifyListenerOutputSchema.infer

export const ModifyLoadBalancerAttributesOutputSchema = type({
  'Attributes?': type(LoadBalancerAttributesSchema).and(
    type('unknown').describe('Information about the load balancer attributes.'),
  ),
}).configure({ ref: 'ModifyLoadBalancerAttributesOutput' })

export type ModifyLoadBalancerAttributesOutput =
  typeof ModifyLoadBalancerAttributesOutputSchema.infer

export const ModifyRuleOutputSchema = type({
  'Rules?': type(RulesSchema).and(type('unknown').describe('Information about the modified rule.')),
}).configure({ ref: 'ModifyRuleOutput' })

export type ModifyRuleOutput = typeof ModifyRuleOutputSchema.infer

export const ModifyTargetGroupOutputSchema = type({
  'TargetGroups?': type(TargetGroupsSchema).and(
    type('unknown').describe('Information about the modified target group.'),
  ),
}).configure({ ref: 'ModifyTargetGroupOutput' })

export type ModifyTargetGroupOutput = typeof ModifyTargetGroupOutputSchema.infer

export const ModifyTargetGroupAttributesOutputSchema = type({
  'Attributes?': type(TargetGroupAttributesSchema).and(
    type('unknown').describe('Information about the attributes.'),
  ),
}).configure({ ref: 'ModifyTargetGroupAttributesOutput' })

export type ModifyTargetGroupAttributesOutput = typeof ModifyTargetGroupAttributesOutputSchema.infer

export const RegisterTargetsOutputSchema = type({}).configure({ ref: 'RegisterTargetsOutput' })

export type RegisterTargetsOutput = typeof RegisterTargetsOutputSchema.infer

export const RemoveListenerCertificatesOutputSchema = type({}).configure({
  ref: 'RemoveListenerCertificatesOutput',
})

export type RemoveListenerCertificatesOutput = typeof RemoveListenerCertificatesOutputSchema.infer

export const RemoveTagsOutputSchema = type({}).configure({ ref: 'RemoveTagsOutput' })

export type RemoveTagsOutput = typeof RemoveTagsOutputSchema.infer

export const SetIpAddressTypeOutputSchema = type({
  'IpAddressType?': type(IpAddressTypeSchema).and(type('unknown').describe('The IP address type.')),
}).configure({ ref: 'SetIpAddressTypeOutput' })

export type SetIpAddressTypeOutput = typeof SetIpAddressTypeOutputSchema.infer

export const SetRulePrioritiesOutputSchema = type({
  'Rules?': type(RulesSchema).and(type('unknown').describe('Information about the rules.')),
}).configure({ ref: 'SetRulePrioritiesOutput' })

export type SetRulePrioritiesOutput = typeof SetRulePrioritiesOutputSchema.infer

export const RulePrioritySchema = type('number.integer >= 1 & number.integer <= 50000').configure({
  ref: 'RulePriority',
})

export type RulePriority = typeof RulePrioritySchema.infer

export const RulePriorityPairSchema = type({
  'RuleArn?': type(RuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
  'Priority?': type(RulePrioritySchema).and(type('unknown').describe('The rule priority.')),
})
  .describe('Information about the priorities for the rules for a listener.')
  .configure({ ref: 'RulePriorityPair' })

export type RulePriorityPair = typeof RulePriorityPairSchema.infer

export const SetSecurityGroupsOutputSchema = type({
  'SecurityGroupIds?': type(SecurityGroupsSchema).and(
    type('unknown').describe('The IDs of the security groups associated with the load balancer.'),
  ),
}).configure({ ref: 'SetSecurityGroupsOutput' })

export type SetSecurityGroupsOutput = typeof SetSecurityGroupsOutputSchema.infer

export const SetSubnetsOutputSchema = type({
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe('Information about the subnets.'),
  ),
  'IpAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe('[Network Load Balancers] The IP address type.'),
  ),
}).configure({ ref: 'SetSubnetsOutput' })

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
}).configure({ ref: 'AddListenerCertificatesInput' })

export type AddListenerCertificatesInput = typeof AddListenerCertificatesInputSchema.infer

export const ResourceArnsSchema = type(ResourceArnSchema).array().configure({ ref: 'ResourceArns' })

export type ResourceArns = typeof ResourceArnsSchema.infer

export const AddTagsInputSchema = type({
  ResourceArns: type(ResourceArnsSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  Tags: type(TagListSchema).and(type('unknown').describe('The tags.')),
}).configure({ ref: 'AddTagsInput' })

export type AddTagsInput = typeof AddTagsInputSchema.infer

export const AuthenticateCognitoActionAuthenticationRequestParamNameSchema = type(
  'string',
).configure({ ref: 'AuthenticateCognitoActionAuthenticationRequestParamName' })

export type AuthenticateCognitoActionAuthenticationRequestParamName =
  typeof AuthenticateCognitoActionAuthenticationRequestParamNameSchema.infer

export const AuthenticateOidcActionAuthenticationRequestParamNameSchema = type('string').configure({
  ref: 'AuthenticateOidcActionAuthenticationRequestParamName',
})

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
}).configure({ ref: 'CreateListenerInput' })

export type CreateListenerInput = typeof CreateListenerInputSchema.infer

export const SubnetsSchema = type(SubnetIdSchema).array().configure({ ref: 'Subnets' })

export type Subnets = typeof SubnetsSchema.infer

export const SubnetMappingsSchema = type(SubnetMappingSchema)
  .array()
  .configure({ ref: 'SubnetMappings' })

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
}).configure({ ref: 'CreateLoadBalancerInput' })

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
}).configure({ ref: 'CreateRuleInput' })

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
}).configure({ ref: 'CreateTargetGroupInput' })

export type CreateTargetGroupInput = typeof CreateTargetGroupInputSchema.infer

export const DeleteListenerInputSchema = type({
  ListenerArn: type(ListenerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the listener.'),
  ),
}).configure({ ref: 'DeleteListenerInput' })

export type DeleteListenerInput = typeof DeleteListenerInputSchema.infer

export const DeleteLoadBalancerInputSchema = type({
  LoadBalancerArn: type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
}).configure({ ref: 'DeleteLoadBalancerInput' })

export type DeleteLoadBalancerInput = typeof DeleteLoadBalancerInputSchema.infer

export const DeleteRuleInputSchema = type({
  RuleArn: type(RuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
}).configure({ ref: 'DeleteRuleInput' })

export type DeleteRuleInput = typeof DeleteRuleInputSchema.infer

export const DeleteTargetGroupInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
}).configure({ ref: 'DeleteTargetGroupInput' })

export type DeleteTargetGroupInput = typeof DeleteTargetGroupInputSchema.infer

export const TargetDescriptionsSchema = type(TargetDescriptionSchema)
  .array()
  .configure({ ref: 'TargetDescriptions' })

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
}).configure({ ref: 'DeregisterTargetsInput' })

export type DeregisterTargetsInput = typeof DeregisterTargetsInputSchema.infer

export const PageSizeSchema = type('number.integer >= 1 & number.integer <= 400').configure({
  ref: 'PageSize',
})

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
}).configure({ ref: 'DescribeAccountLimitsInput' })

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
}).configure({ ref: 'DescribeListenerCertificatesInput' })

export type DescribeListenerCertificatesInput = typeof DescribeListenerCertificatesInputSchema.infer

export const ListenerArnsSchema = type(ListenerArnSchema).array().configure({ ref: 'ListenerArns' })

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
}).configure({ ref: 'DescribeListenersInput' })

export type DescribeListenersInput = typeof DescribeListenersInputSchema.infer

export const DescribeLoadBalancerAttributesInputSchema = type({
  LoadBalancerArn: type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
}).configure({ ref: 'DescribeLoadBalancerAttributesInput' })

export type DescribeLoadBalancerAttributesInput =
  typeof DescribeLoadBalancerAttributesInputSchema.infer

export const LoadBalancerNamesSchema = type(LoadBalancerNameSchema)
  .array()
  .configure({ ref: 'LoadBalancerNames' })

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
}).configure({ ref: 'DescribeLoadBalancersInput' })

export type DescribeLoadBalancersInput = typeof DescribeLoadBalancersInputSchema.infer

export const RuleArnsSchema = type(RuleArnSchema).array().configure({ ref: 'RuleArns' })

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
}).configure({ ref: 'DescribeRulesInput' })

export type DescribeRulesInput = typeof DescribeRulesInputSchema.infer

export const SslPolicyNamesSchema = type(SslPolicyNameSchema)
  .array()
  .configure({ ref: 'SslPolicyNames' })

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
}).configure({ ref: 'DescribeSSLPoliciesInput' })

export type DescribeSSLPoliciesInput = typeof DescribeSSLPoliciesInputSchema.infer

export const DescribeTagsInputSchema = type({
  ResourceArns: type(ResourceArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARN) of the resources. You can specify up to 20 resources in a single call.',
    ),
  ),
}).configure({ ref: 'DescribeTagsInput' })

export type DescribeTagsInput = typeof DescribeTagsInputSchema.infer

export const DescribeTargetGroupAttributesInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
}).configure({ ref: 'DescribeTargetGroupAttributesInput' })

export type DescribeTargetGroupAttributesInput =
  typeof DescribeTargetGroupAttributesInputSchema.infer

export const TargetGroupArnsSchema = type(TargetGroupArnSchema)
  .array()
  .configure({ ref: 'TargetGroupArns' })

export type TargetGroupArns = typeof TargetGroupArnsSchema.infer

export const TargetGroupNamesSchema = type(TargetGroupNameSchema)
  .array()
  .configure({ ref: 'TargetGroupNames' })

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
}).configure({ ref: 'DescribeTargetGroupsInput' })

export type DescribeTargetGroupsInput = typeof DescribeTargetGroupsInputSchema.infer

export const DescribeTargetHealthInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  'Targets?': type(TargetDescriptionsSchema).and(type('unknown').describe('The targets.')),
}).configure({ ref: 'DescribeTargetHealthInput' })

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
}).configure({ ref: 'ModifyListenerInput' })

export type ModifyListenerInput = typeof ModifyListenerInputSchema.infer

export const ModifyLoadBalancerAttributesInputSchema = type({
  LoadBalancerArn: type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  Attributes: type(LoadBalancerAttributesSchema).and(
    type('unknown').describe('The load balancer attributes.'),
  ),
}).configure({ ref: 'ModifyLoadBalancerAttributesInput' })

export type ModifyLoadBalancerAttributesInput = typeof ModifyLoadBalancerAttributesInputSchema.infer

export const ModifyRuleInputSchema = type({
  RuleArn: type(RuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
  'Conditions?': type(RuleConditionListSchema).and(type('unknown').describe('The conditions.')),
  'Actions?': type(ActionsSchema).and(type('unknown').describe('The actions.')),
}).configure({ ref: 'ModifyRuleInput' })

export type ModifyRuleInput = typeof ModifyRuleInputSchema.infer

export const ModifyTargetGroupAttributesInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  Attributes: type(TargetGroupAttributesSchema).and(type('unknown').describe('The attributes.')),
}).configure({ ref: 'ModifyTargetGroupAttributesInput' })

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
}).configure({ ref: 'ModifyTargetGroupInput' })

export type ModifyTargetGroupInput = typeof ModifyTargetGroupInputSchema.infer

export const RegisterTargetsInputSchema = type({
  TargetGroupArn: type(TargetGroupArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target group.'),
  ),
  Targets: type(TargetDescriptionsSchema).and(type('unknown').describe('The targets.')),
}).configure({ ref: 'RegisterTargetsInput' })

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
}).configure({ ref: 'RemoveListenerCertificatesInput' })

export type RemoveListenerCertificatesInput = typeof RemoveListenerCertificatesInputSchema.infer

export const TagKeysSchema = type(TagKeySchema).array().configure({ ref: 'TagKeys' })

export type TagKeys = typeof TagKeysSchema.infer

export const RemoveTagsInputSchema = type({
  ResourceArns: type(ResourceArnsSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe('The tag keys for the tags to remove.'),
  ),
}).configure({ ref: 'RemoveTagsInput' })

export type RemoveTagsInput = typeof RemoveTagsInputSchema.infer

export const RulePriorityListSchema = type(RulePriorityPairSchema)
  .array()
  .configure({ ref: 'RulePriorityList' })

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
}).configure({ ref: 'SetIpAddressTypeInput' })

export type SetIpAddressTypeInput = typeof SetIpAddressTypeInputSchema.infer

export const SetRulePrioritiesInputSchema = type({
  RulePriorities: type(RulePriorityListSchema).and(
    type('unknown').describe('The rule priorities.'),
  ),
}).configure({ ref: 'SetRulePrioritiesInput' })

export type SetRulePrioritiesInput = typeof SetRulePrioritiesInputSchema.infer

export const SetSecurityGroupsInputSchema = type({
  LoadBalancerArn: type(LoadBalancerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  SecurityGroups: type(SecurityGroupsSchema).and(
    type('unknown').describe('The IDs of the security groups.'),
  ),
}).configure({ ref: 'SetSecurityGroupsInput' })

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
}).configure({ ref: 'SetSubnetsInput' })

export type SetSubnetsInput = typeof SetSubnetsInputSchema.infer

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
