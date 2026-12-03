import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CertificateArnSchema = v.string()

export type CertificateArn = v.InferOutput<typeof CertificateArnSchema>

export const DefaultSchema = v.boolean()

export type Default = v.InferOutput<typeof DefaultSchema>

export const CertificateSchema = v.pipe(
  v.partial(
    v.object({
      CertificateArn: v.intersect([
        CertificateArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the certificate.')),
      ]),
      IsDefault: v.intersect([
        DefaultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about an SSL server certificate.'),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const CertificateListSchema = v.array(CertificateSchema)

export type CertificateList = v.InferOutput<typeof CertificateListSchema>

export const AddListenerCertificatesOutputSchema = v.partial(
  v.object({
    Certificates: v.intersect([
      CertificateListSchema,
      v.pipe(v.any(), v.description('Information about the certificates in the certificate list.')),
    ]),
  }),
)

export type AddListenerCertificatesOutput = v.InferOutput<
  typeof AddListenerCertificatesOutputSchema
>

export const ListenerNotFoundExceptionSchema = v.any()

export type ListenerNotFoundException = v.InferOutput<typeof ListenerNotFoundExceptionSchema>

export const TooManyCertificatesExceptionSchema = v.any()

export type TooManyCertificatesException = v.InferOutput<typeof TooManyCertificatesExceptionSchema>

export const CertificateNotFoundExceptionSchema = v.any()

export type CertificateNotFoundException = v.InferOutput<typeof CertificateNotFoundExceptionSchema>

export const AddTagsOutputSchema = v.partial(v.object({}))

export type AddTagsOutput = v.InferOutput<typeof AddTagsOutputSchema>

export const ResourceArnSchema = v.string()

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
    Value: v.optional(
      v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
    ),
  }),
  v.description('Information about a tag.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const DuplicateTagKeysExceptionSchema = v.any()

export type DuplicateTagKeysException = v.InferOutput<typeof DuplicateTagKeysExceptionSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const LoadBalancerNotFoundExceptionSchema = v.any()

export type LoadBalancerNotFoundException = v.InferOutput<
  typeof LoadBalancerNotFoundExceptionSchema
>

export const TargetGroupNotFoundExceptionSchema = v.any()

export type TargetGroupNotFoundException = v.InferOutput<typeof TargetGroupNotFoundExceptionSchema>

export const RuleNotFoundExceptionSchema = v.any()

export type RuleNotFoundException = v.InferOutput<typeof RuleNotFoundExceptionSchema>

export const ListenerArnSchema = v.string()

export type ListenerArn = v.InferOutput<typeof ListenerArnSchema>

export const LoadBalancerArnSchema = v.string()

export type LoadBalancerArn = v.InferOutput<typeof LoadBalancerArnSchema>

export const PortSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))

export type Port = v.InferOutput<typeof PortSchema>

export const ProtocolEnumSchema = v.picklist([
  'HTTP',
  'HTTPS',
  'TCP',
  'TLS',
  'UDP',
  'TCP_UDP',
  'GENEVE',
])

export type ProtocolEnum = v.InferOutput<typeof ProtocolEnumSchema>

export const SslPolicyNameSchema = v.string()

export type SslPolicyName = v.InferOutput<typeof SslPolicyNameSchema>

export const ActionTypeEnumSchema = v.picklist([
  'forward',
  'authenticate-oidc',
  'authenticate-cognito',
  'redirect',
  'fixed-response',
])

export type ActionTypeEnum = v.InferOutput<typeof ActionTypeEnumSchema>

export const TargetGroupArnSchema = v.string()

export type TargetGroupArn = v.InferOutput<typeof TargetGroupArnSchema>

export const AuthenticateOidcActionIssuerSchema = v.string()

export type AuthenticateOidcActionIssuer = v.InferOutput<typeof AuthenticateOidcActionIssuerSchema>

export const AuthenticateOidcActionAuthorizationEndpointSchema = v.string()

export type AuthenticateOidcActionAuthorizationEndpoint = v.InferOutput<
  typeof AuthenticateOidcActionAuthorizationEndpointSchema
>

export const AuthenticateOidcActionTokenEndpointSchema = v.string()

export type AuthenticateOidcActionTokenEndpoint = v.InferOutput<
  typeof AuthenticateOidcActionTokenEndpointSchema
>

export const AuthenticateOidcActionUserInfoEndpointSchema = v.string()

export type AuthenticateOidcActionUserInfoEndpoint = v.InferOutput<
  typeof AuthenticateOidcActionUserInfoEndpointSchema
>

export const AuthenticateOidcActionClientIdSchema = v.string()

export type AuthenticateOidcActionClientId = v.InferOutput<
  typeof AuthenticateOidcActionClientIdSchema
>

export const AuthenticateOidcActionClientSecretSchema = v.string()

export type AuthenticateOidcActionClientSecret = v.InferOutput<
  typeof AuthenticateOidcActionClientSecretSchema
>

export const AuthenticateOidcActionSessionCookieNameSchema = v.string()

export type AuthenticateOidcActionSessionCookieName = v.InferOutput<
  typeof AuthenticateOidcActionSessionCookieNameSchema
>

export const AuthenticateOidcActionScopeSchema = v.string()

export type AuthenticateOidcActionScope = v.InferOutput<typeof AuthenticateOidcActionScopeSchema>

export const AuthenticateOidcActionSessionTimeoutSchema = v.pipe(v.number(), v.integer())

export type AuthenticateOidcActionSessionTimeout = v.InferOutput<
  typeof AuthenticateOidcActionSessionTimeoutSchema
>

export const AuthenticateOidcActionAuthenticationRequestParamValueSchema = v.string()

export type AuthenticateOidcActionAuthenticationRequestParamValue = v.InferOutput<
  typeof AuthenticateOidcActionAuthenticationRequestParamValueSchema
>

export const AuthenticateOidcActionAuthenticationRequestExtraParamsSchema = v.record(
  v.string(),
  AuthenticateOidcActionAuthenticationRequestParamValueSchema,
)

export type AuthenticateOidcActionAuthenticationRequestExtraParams = v.InferOutput<
  typeof AuthenticateOidcActionAuthenticationRequestExtraParamsSchema
>

export const AuthenticateOidcActionConditionalBehaviorEnumSchema = v.picklist([
  'deny',
  'allow',
  'authenticate',
])

export type AuthenticateOidcActionConditionalBehaviorEnum = v.InferOutput<
  typeof AuthenticateOidcActionConditionalBehaviorEnumSchema
>

export const AuthenticateOidcActionUseExistingClientSecretSchema = v.boolean()

export type AuthenticateOidcActionUseExistingClientSecret = v.InferOutput<
  typeof AuthenticateOidcActionUseExistingClientSecretSchema
>

export const AuthenticateOidcActionConfigSchema = v.pipe(
  v.object({
    Issuer: v.intersect([
      AuthenticateOidcActionIssuerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
        ),
      ),
    ]),
    AuthorizationEndpoint: v.intersect([
      AuthenticateOidcActionAuthorizationEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
        ),
      ),
    ]),
    TokenEndpoint: v.intersect([
      AuthenticateOidcActionTokenEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
        ),
      ),
    ]),
    UserInfoEndpoint: v.intersect([
      AuthenticateOidcActionUserInfoEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
        ),
      ),
    ]),
    ClientId: v.intersect([
      AuthenticateOidcActionClientIdSchema,
      v.pipe(v.any(), v.description('The OAuth 2.0 client identifier.')),
    ]),
    ClientSecret: v.optional(
      v.intersect([
        AuthenticateOidcActionClientSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
          ),
        ),
      ]),
    ),
    SessionCookieName: v.optional(
      v.intersect([
        AuthenticateOidcActionSessionCookieNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
          ),
        ),
      ]),
    ),
    Scope: v.optional(
      v.intersect([
        AuthenticateOidcActionScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
          ),
        ),
      ]),
    ),
    SessionTimeout: v.optional(
      v.intersect([
        AuthenticateOidcActionSessionTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
          ),
        ),
      ]),
    ),
    AuthenticationRequestExtraParams: v.optional(
      v.intersect([
        AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
          ),
        ),
      ]),
    ),
    OnUnauthenticatedRequest: v.optional(
      v.intersect([
        AuthenticateOidcActionConditionalBehaviorEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    UseExistingClientSecret: v.optional(
      v.intersect([
        AuthenticateOidcActionUseExistingClientSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
  ),
)

export type AuthenticateOidcActionConfig = v.InferOutput<typeof AuthenticateOidcActionConfigSchema>

export const AuthenticateCognitoActionUserPoolArnSchema = v.string()

export type AuthenticateCognitoActionUserPoolArn = v.InferOutput<
  typeof AuthenticateCognitoActionUserPoolArnSchema
>

export const AuthenticateCognitoActionUserPoolClientIdSchema = v.string()

export type AuthenticateCognitoActionUserPoolClientId = v.InferOutput<
  typeof AuthenticateCognitoActionUserPoolClientIdSchema
>

export const AuthenticateCognitoActionUserPoolDomainSchema = v.string()

export type AuthenticateCognitoActionUserPoolDomain = v.InferOutput<
  typeof AuthenticateCognitoActionUserPoolDomainSchema
>

export const AuthenticateCognitoActionSessionCookieNameSchema = v.string()

export type AuthenticateCognitoActionSessionCookieName = v.InferOutput<
  typeof AuthenticateCognitoActionSessionCookieNameSchema
>

export const AuthenticateCognitoActionScopeSchema = v.string()

export type AuthenticateCognitoActionScope = v.InferOutput<
  typeof AuthenticateCognitoActionScopeSchema
>

export const AuthenticateCognitoActionSessionTimeoutSchema = v.pipe(v.number(), v.integer())

export type AuthenticateCognitoActionSessionTimeout = v.InferOutput<
  typeof AuthenticateCognitoActionSessionTimeoutSchema
>

export const AuthenticateCognitoActionAuthenticationRequestParamValueSchema = v.string()

export type AuthenticateCognitoActionAuthenticationRequestParamValue = v.InferOutput<
  typeof AuthenticateCognitoActionAuthenticationRequestParamValueSchema
>

export const AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema = v.record(
  v.string(),
  AuthenticateCognitoActionAuthenticationRequestParamValueSchema,
)

export type AuthenticateCognitoActionAuthenticationRequestExtraParams = v.InferOutput<
  typeof AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema
>

export const AuthenticateCognitoActionConditionalBehaviorEnumSchema = v.picklist([
  'deny',
  'allow',
  'authenticate',
])

export type AuthenticateCognitoActionConditionalBehaviorEnum = v.InferOutput<
  typeof AuthenticateCognitoActionConditionalBehaviorEnumSchema
>

export const AuthenticateCognitoActionConfigSchema = v.pipe(
  v.object({
    UserPoolArn: v.intersect([
      AuthenticateCognitoActionUserPoolArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Amazon Cognito user pool.'),
      ),
    ]),
    UserPoolClientId: v.intersect([
      AuthenticateCognitoActionUserPoolClientIdSchema,
      v.pipe(v.any(), v.description('The ID of the Amazon Cognito user pool client.')),
    ]),
    UserPoolDomain: v.intersect([
      AuthenticateCognitoActionUserPoolDomainSchema,
      v.pipe(
        v.any(),
        v.description(
          'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
        ),
      ),
    ]),
    SessionCookieName: v.optional(
      v.intersect([
        AuthenticateCognitoActionSessionCookieNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
          ),
        ),
      ]),
    ),
    Scope: v.optional(
      v.intersect([
        AuthenticateCognitoActionScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
          ),
        ),
      ]),
    ),
    SessionTimeout: v.optional(
      v.intersect([
        AuthenticateCognitoActionSessionTimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
          ),
        ),
      ]),
    ),
    AuthenticationRequestExtraParams: v.optional(
      v.intersect([
        AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
          ),
        ),
      ]),
    ),
    OnUnauthenticatedRequest: v.optional(
      v.intersect([
        AuthenticateCognitoActionConditionalBehaviorEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
  ),
)

export type AuthenticateCognitoActionConfig = v.InferOutput<
  typeof AuthenticateCognitoActionConfigSchema
>

export const ActionOrderSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000))

export type ActionOrder = v.InferOutput<typeof ActionOrderSchema>

export const RedirectActionProtocolSchema = v.pipe(v.string(), v.regex(/^(HTTPS?|#\{protocol\})$/))

export type RedirectActionProtocol = v.InferOutput<typeof RedirectActionProtocolSchema>

export const RedirectActionPortSchema = v.string()

export type RedirectActionPort = v.InferOutput<typeof RedirectActionPortSchema>

export const RedirectActionHostSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type RedirectActionHost = v.InferOutput<typeof RedirectActionHostSchema>

export const RedirectActionPathSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type RedirectActionPath = v.InferOutput<typeof RedirectActionPathSchema>

export const RedirectActionQuerySchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type RedirectActionQuery = v.InferOutput<typeof RedirectActionQuerySchema>

export const RedirectActionStatusCodeEnumSchema = v.picklist(['HTTP_301', 'HTTP_302'])

export type RedirectActionStatusCodeEnum = v.InferOutput<typeof RedirectActionStatusCodeEnumSchema>

export const RedirectActionConfigSchema = v.pipe(
  v.object({
    Protocol: v.optional(
      v.intersect([
        RedirectActionProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            'The protocol. You can specify HTTP, HTTPS, or #{protocol}. You can redirect HTTP to HTTP, HTTP to HTTPS, and HTTPS to HTTPS. You cannot redirect HTTPS to HTTP.',
          ),
        ),
      ]),
    ),
    Port: v.optional(
      v.intersect([
        RedirectActionPortSchema,
        v.pipe(
          v.any(),
          v.description('The port. You can specify a value from 1 to 65535 or #{port}.'),
        ),
      ]),
    ),
    Host: v.optional(
      v.intersect([
        RedirectActionHostSchema,
        v.pipe(
          v.any(),
          v.description(
            'The hostname. This component is not percent-encoded. The hostname can contain #{host}.',
          ),
        ),
      ]),
    ),
    Path: v.optional(
      v.intersect([
        RedirectActionPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The absolute path, starting with the leading "/". This component is not percent-encoded. The path can contain #{host}, #{path}, and #{port}.',
          ),
        ),
      ]),
    ),
    Query: v.optional(
      v.intersect([
        RedirectActionQuerySchema,
        v.pipe(
          v.any(),
          v.description(
            'The query parameters, URL-encoded when necessary, but not percent-encoded. Do not include the leading "?", as it is automatically added. You can specify any of the reserved keywords.',
          ),
        ),
      ]),
    ),
    StatusCode: v.intersect([
      RedirectActionStatusCodeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The HTTP redirect code. The redirect is either permanent (HTTP 301) or temporary (HTTP 302).',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Information about a redirect action.</p> <p>A URI consists of the following components: protocol://hostname:port/path?query. You must modify at least one of the following components to avoid a redirect loop: protocol, hostname, port, or path. Any components that you do not modify retain their original values.</p> <p>You can reuse URI components using the following reserved keywords:</p> <ul> <li> <p>#{protocol}</p> </li> <li> <p>#{host}</p> </li> <li> <p>#{port}</p> </li> <li> <p>#{path} (the leading "/" is removed)</p> </li> <li> <p>#{query}</p> </li> </ul> <p>For example, you can change the path to "/new/#{path}", the hostname to "example.#{host}", or the query to "#{query}&amp;value=xyz".</p>',
  ),
)

export type RedirectActionConfig = v.InferOutput<typeof RedirectActionConfigSchema>

export const FixedResponseActionMessageSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type FixedResponseActionMessage = v.InferOutput<typeof FixedResponseActionMessageSchema>

export const FixedResponseActionStatusCodeSchema = v.pipe(v.string(), v.regex(/^(2|4|5)\d\d$/))

export type FixedResponseActionStatusCode = v.InferOutput<
  typeof FixedResponseActionStatusCodeSchema
>

export const FixedResponseActionContentTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(32),
)

export type FixedResponseActionContentType = v.InferOutput<
  typeof FixedResponseActionContentTypeSchema
>

export const FixedResponseActionConfigSchema = v.pipe(
  v.object({
    MessageBody: v.optional(
      v.intersect([
        FixedResponseActionMessageSchema,
        v.pipe(v.any(), v.description('The message.')),
      ]),
    ),
    StatusCode: v.intersect([
      FixedResponseActionStatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP response code (2XX, 4XX, or 5XX).')),
    ]),
    ContentType: v.optional(
      v.intersect([
        FixedResponseActionContentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The content type.</p> <p>Valid Values: text/plain | text/css | text/html | application/javascript | application/json</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about an action that returns a custom HTTP response.'),
)

export type FixedResponseActionConfig = v.InferOutput<typeof FixedResponseActionConfigSchema>

export const TargetGroupWeightSchema = v.pipe(v.number(), v.integer())

export type TargetGroupWeight = v.InferOutput<typeof TargetGroupWeightSchema>

export const TargetGroupTupleSchema = v.pipe(
  v.partial(
    v.object({
      TargetGroupArn: v.intersect([
        TargetGroupArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target group.')),
      ]),
      Weight: v.intersect([
        TargetGroupWeightSchema,
        v.pipe(v.any(), v.description('The weight. The range is 0 to 999.')),
      ]),
    }),
  ),
  v.description(
    'Information about how traffic will be distributed between multiple target groups in a forward rule.',
  ),
)

export type TargetGroupTuple = v.InferOutput<typeof TargetGroupTupleSchema>

export const TargetGroupListSchema = v.array(TargetGroupTupleSchema)

export type TargetGroupList = v.InferOutput<typeof TargetGroupListSchema>

export const TargetGroupStickinessEnabledSchema = v.boolean()

export type TargetGroupStickinessEnabled = v.InferOutput<typeof TargetGroupStickinessEnabledSchema>

export const TargetGroupStickinessDurationSecondsSchema = v.pipe(v.number(), v.integer())

export type TargetGroupStickinessDurationSeconds = v.InferOutput<
  typeof TargetGroupStickinessDurationSecondsSchema
>

export const TargetGroupStickinessConfigSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        TargetGroupStickinessEnabledSchema,
        v.pipe(v.any(), v.description('Indicates whether target group stickiness is enabled.')),
      ]),
      DurationSeconds: v.intersect([
        TargetGroupStickinessDurationSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the target group stickiness for a rule.'),
)

export type TargetGroupStickinessConfig = v.InferOutput<typeof TargetGroupStickinessConfigSchema>

export const ForwardActionConfigSchema = v.pipe(
  v.partial(
    v.object({
      TargetGroups: v.intersect([
        TargetGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target groups. For Network Load Balancers, you can specify a single target group.',
          ),
        ),
      ]),
      TargetGroupStickinessConfig: v.intersect([
        TargetGroupStickinessConfigSchema,
        v.pipe(v.any(), v.description('The target group stickiness for the rule.')),
      ]),
    }),
  ),
  v.description('Information about a forward action.'),
)

export type ForwardActionConfig = v.InferOutput<typeof ForwardActionConfigSchema>

export const ActionSchema = v.pipe(
  v.object({
    Type: v.intersect([
      ActionTypeEnumSchema,
      v.pipe(v.any(), v.description('The type of action.')),
    ]),
    TargetGroupArn: v.optional(
      v.intersect([
        TargetGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
          ),
        ),
      ]),
    ),
    AuthenticateOidcConfig: v.optional(
      v.intersect([
        AuthenticateOidcActionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
          ),
        ),
      ]),
    ),
    AuthenticateCognitoConfig: v.optional(
      v.intersect([
        AuthenticateCognitoActionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
          ),
        ),
      ]),
    ),
    Order: v.optional(
      v.intersect([
        ActionOrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
          ),
        ),
      ]),
    ),
    RedirectConfig: v.optional(
      v.intersect([
        RedirectActionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
          ),
        ),
      ]),
    ),
    FixedResponseConfig: v.optional(
      v.intersect([
        FixedResponseActionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
          ),
        ),
      ]),
    ),
    ForwardConfig: v.optional(
      v.intersect([
        ForwardActionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
  ),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const ActionsSchema = v.array(ActionSchema)

export type Actions = v.InferOutput<typeof ActionsSchema>

export const AlpnPolicyValueSchema = v.string()

export type AlpnPolicyValue = v.InferOutput<typeof AlpnPolicyValueSchema>

export const AlpnPolicyNameSchema = v.array(AlpnPolicyValueSchema)

export type AlpnPolicyName = v.InferOutput<typeof AlpnPolicyNameSchema>

export const ListenerSchema = v.pipe(
  v.partial(
    v.object({
      ListenerArn: v.intersect([
        ListenerArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
      ]),
      LoadBalancerArn: v.intersect([
        LoadBalancerArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
      ]),
      Port: v.intersect([
        PortSchema,
        v.pipe(v.any(), v.description('The port on which the load balancer is listening.')),
      ]),
      Protocol: v.intersect([
        ProtocolEnumSchema,
        v.pipe(
          v.any(),
          v.description('The protocol for connections from clients to the load balancer.'),
        ),
      ]),
      Certificates: v.intersect([
        CertificateListSchema,
        v.pipe(
          v.any(),
          v.description('[HTTPS or TLS listener] The default certificate for the listener.'),
        ),
      ]),
      SslPolicy: v.intersect([
        SslPolicyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '[HTTPS or TLS listener] The security policy that defines which protocols and ciphers are supported.',
          ),
        ),
      ]),
      DefaultActions: v.intersect([
        ActionsSchema,
        v.pipe(v.any(), v.description('The default actions for the listener.')),
      ]),
      AlpnPolicy: v.intersect([
        AlpnPolicyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '[TLS listener] The name of the Application-Layer Protocol Negotiation (ALPN) policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a listener.'),
)

export type Listener = v.InferOutput<typeof ListenerSchema>

export const ListenersSchema = v.array(ListenerSchema)

export type Listeners = v.InferOutput<typeof ListenersSchema>

export const CreateListenerOutputSchema = v.pipe(
  v.partial(
    v.object({
      Listeners: v.intersect([
        ListenersSchema,
        v.pipe(v.any(), v.description('Information about the listener.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type CreateListenerOutput = v.InferOutput<typeof CreateListenerOutputSchema>

export const DuplicateListenerExceptionSchema = v.any()

export type DuplicateListenerException = v.InferOutput<typeof DuplicateListenerExceptionSchema>

export const TooManyListenersExceptionSchema = v.any()

export type TooManyListenersException = v.InferOutput<typeof TooManyListenersExceptionSchema>

export const TargetGroupAssociationLimitExceptionSchema = v.any()

export type TargetGroupAssociationLimitException = v.InferOutput<
  typeof TargetGroupAssociationLimitExceptionSchema
>

export const InvalidConfigurationRequestExceptionSchema = v.any()

export type InvalidConfigurationRequestException = v.InferOutput<
  typeof InvalidConfigurationRequestExceptionSchema
>

export const IncompatibleProtocolsExceptionSchema = v.any()

export type IncompatibleProtocolsException = v.InferOutput<
  typeof IncompatibleProtocolsExceptionSchema
>

export const SSLPolicyNotFoundExceptionSchema = v.any()

export type SSLPolicyNotFoundException = v.InferOutput<typeof SSLPolicyNotFoundExceptionSchema>

export const UnsupportedProtocolExceptionSchema = v.any()

export type UnsupportedProtocolException = v.InferOutput<typeof UnsupportedProtocolExceptionSchema>

export const TooManyRegistrationsForTargetIdExceptionSchema = v.any()

export type TooManyRegistrationsForTargetIdException = v.InferOutput<
  typeof TooManyRegistrationsForTargetIdExceptionSchema
>

export const TooManyTargetsExceptionSchema = v.any()

export type TooManyTargetsException = v.InferOutput<typeof TooManyTargetsExceptionSchema>

export const TooManyActionsExceptionSchema = v.any()

export type TooManyActionsException = v.InferOutput<typeof TooManyActionsExceptionSchema>

export const InvalidLoadBalancerActionExceptionSchema = v.any()

export type InvalidLoadBalancerActionException = v.InferOutput<
  typeof InvalidLoadBalancerActionExceptionSchema
>

export const TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema = v.any()

export type TooManyUniqueTargetGroupsPerLoadBalancerException = v.InferOutput<
  typeof TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema
>

export const ALPNPolicyNotSupportedExceptionSchema = v.any()

export type ALPNPolicyNotSupportedException = v.InferOutput<
  typeof ALPNPolicyNotSupportedExceptionSchema
>

export const DNSNameSchema = v.string()

export type DNSName = v.InferOutput<typeof DNSNameSchema>

export const CanonicalHostedZoneIdSchema = v.string()

export type CanonicalHostedZoneId = v.InferOutput<typeof CanonicalHostedZoneIdSchema>

export const CreatedTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedTime = v.InferOutput<typeof CreatedTimeSchema>

export const LoadBalancerNameSchema = v.string()

export type LoadBalancerName = v.InferOutput<typeof LoadBalancerNameSchema>

export const LoadBalancerSchemeEnumSchema = v.picklist(['internet-facing', 'internal'])

export type LoadBalancerSchemeEnum = v.InferOutput<typeof LoadBalancerSchemeEnumSchema>

export const VpcIdSchema = v.string()

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const LoadBalancerStateEnumSchema = v.picklist([
  'active',
  'provisioning',
  'active_impaired',
  'failed',
])

export type LoadBalancerStateEnum = v.InferOutput<typeof LoadBalancerStateEnumSchema>

export const StateReasonSchema = v.string()

export type StateReason = v.InferOutput<typeof StateReasonSchema>

export const LoadBalancerStateSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        LoadBalancerStateEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state code. The initial state of the load balancer is <code>provisioning</code>. After the load balancer is fully set up and ready to route traffic, its state is <code>active</code>. If load balancer is routing traffic but does not have the resources it needs to scale, its state is<code>active_impaired</code>. If the load balancer could not be set up, its state is <code>failed</code>.',
          ),
        ),
      ]),
      Reason: v.intersect([
        StateReasonSchema,
        v.pipe(v.any(), v.description('A description of the state.')),
      ]),
    }),
  ),
  v.description('Information about the state of the load balancer.'),
)

export type LoadBalancerState = v.InferOutput<typeof LoadBalancerStateSchema>

export const LoadBalancerTypeEnumSchema = v.picklist(['application', 'network', 'gateway'])

export type LoadBalancerTypeEnum = v.InferOutput<typeof LoadBalancerTypeEnumSchema>

export const ZoneNameSchema = v.string()

export type ZoneName = v.InferOutput<typeof ZoneNameSchema>

export const SubnetIdSchema = v.string()

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const OutpostIdSchema = v.string()

export type OutpostId = v.InferOutput<typeof OutpostIdSchema>

export const IpAddressSchema = v.string()

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const AllocationIdSchema = v.string()

export type AllocationId = v.InferOutput<typeof AllocationIdSchema>

export const PrivateIPv4AddressSchema = v.string()

export type PrivateIPv4Address = v.InferOutput<typeof PrivateIPv4AddressSchema>

export const IPv6AddressSchema = v.string()

export type IPv6Address = v.InferOutput<typeof IPv6AddressSchema>

export const LoadBalancerAddressSchema = v.pipe(
  v.partial(
    v.object({
      IpAddress: v.intersect([
        IpAddressSchema,
        v.pipe(v.any(), v.description('The static IP address.')),
      ]),
      AllocationId: v.intersect([
        AllocationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Network Load Balancers] The allocation ID of the Elastic IP address for an internal-facing load balancer.',
          ),
        ),
      ]),
      PrivateIPv4Address: v.intersect([
        PrivateIPv4AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Network Load Balancers] The private IPv4 address for an internal load balancer.',
          ),
        ),
      ]),
      IPv6Address: v.intersect([
        IPv6AddressSchema,
        v.pipe(v.any(), v.description('[Network Load Balancers] The IPv6 address.')),
      ]),
    }),
  ),
  v.description('Information about a static IP address for a load balancer.'),
)

export type LoadBalancerAddress = v.InferOutput<typeof LoadBalancerAddressSchema>

export const LoadBalancerAddressesSchema = v.array(LoadBalancerAddressSchema)

export type LoadBalancerAddresses = v.InferOutput<typeof LoadBalancerAddressesSchema>

export const AvailabilityZoneSchema = v.pipe(
  v.partial(
    v.object({
      ZoneName: v.intersect([
        ZoneNameSchema,
        v.pipe(v.any(), v.description('The name of the Availability Zone.')),
      ]),
      SubnetId: v.intersect([
        SubnetIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the subnet. You can specify one subnet per Availability Zone.'),
        ),
      ]),
      OutpostId: v.intersect([
        OutpostIdSchema,
        v.pipe(
          v.any(),
          v.description('[Application Load Balancers on Outposts] The ID of the Outpost.'),
        ),
      ]),
      LoadBalancerAddresses: v.intersect([
        LoadBalancerAddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Network Load Balancers] If you need static IP addresses for your load balancer, you can specify one Elastic IP address per Availability Zone when you create an internal-facing load balancer. For internal load balancers, you can specify a private IP address from the IPv4 range of the subnet.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about an Availability Zone.'),
)

export type AvailabilityZone = v.InferOutput<typeof AvailabilityZoneSchema>

export const AvailabilityZonesSchema = v.array(AvailabilityZoneSchema)

export type AvailabilityZones = v.InferOutput<typeof AvailabilityZonesSchema>

export const SecurityGroupIdSchema = v.string()

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupsSchema = v.array(SecurityGroupIdSchema)

export type SecurityGroups = v.InferOutput<typeof SecurityGroupsSchema>

export const IpAddressTypeSchema = v.picklist(['ipv4', 'dualstack'])

export type IpAddressType = v.InferOutput<typeof IpAddressTypeSchema>

export const CustomerOwnedIpv4PoolSchema = v.pipe(
  v.string(),
  v.regex(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/),
  v.maxCodePoints(256),
)

export type CustomerOwnedIpv4Pool = v.InferOutput<typeof CustomerOwnedIpv4PoolSchema>

export const LoadBalancerSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancerArn: v.intersect([
        LoadBalancerArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
      ]),
      DNSName: v.intersect([
        DNSNameSchema,
        v.pipe(v.any(), v.description('The public DNS name of the load balancer.')),
      ]),
      CanonicalHostedZoneId: v.intersect([
        CanonicalHostedZoneIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Route 53 hosted zone associated with the load balancer.',
          ),
        ),
      ]),
      CreatedTime: v.intersect([
        CreatedTimeSchema,
        v.pipe(v.any(), v.description('The date and time the load balancer was created.')),
      ]),
      LoadBalancerName: v.intersect([
        LoadBalancerNameSchema,
        v.pipe(v.any(), v.description('The name of the load balancer.')),
      ]),
      Scheme: v.intersect([
        LoadBalancerSchemeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes. Therefore, Internet-facing load balancers can route requests from clients over the internet.</p> <p>The nodes of an internal load balancer have only private IP addresses. The DNS name of an internal load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore, internal load balancers can route requests only from clients with access to the VPC for the load balancer.</p>',
          ),
        ),
      ]),
      VpcId: v.intersect([
        VpcIdSchema,
        v.pipe(v.any(), v.description('The ID of the VPC for the load balancer.')),
      ]),
      State: v.intersect([
        LoadBalancerStateSchema,
        v.pipe(v.any(), v.description('The state of the load balancer.')),
      ]),
      Type: v.intersect([
        LoadBalancerTypeEnumSchema,
        v.pipe(v.any(), v.description('The type of load balancer.')),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(v.any(), v.description('The subnets for the load balancer.')),
      ]),
      SecurityGroups: v.intersect([
        SecurityGroupsSchema,
        v.pipe(v.any(), v.description('The IDs of the security groups for the load balancer.')),
      ]),
      IpAddressType: v.intersect([
        IpAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses).',
          ),
        ),
      ]),
      CustomerOwnedIpv4Pool: v.intersect([
        CustomerOwnedIpv4PoolSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Application Load Balancers on Outposts] The ID of the customer-owned address pool.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a load balancer.'),
)

export type LoadBalancer = v.InferOutput<typeof LoadBalancerSchema>

export const LoadBalancersSchema = v.array(LoadBalancerSchema)

export type LoadBalancers = v.InferOutput<typeof LoadBalancersSchema>

export const CreateLoadBalancerOutputSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancers: v.intersect([
        LoadBalancersSchema,
        v.pipe(v.any(), v.description('Information about the load balancer.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type CreateLoadBalancerOutput = v.InferOutput<typeof CreateLoadBalancerOutputSchema>

export const SubnetMappingSchema = v.pipe(
  v.partial(
    v.object({
      SubnetId: v.intersect([
        SubnetIdSchema,
        v.pipe(v.any(), v.description('The ID of the subnet.')),
      ]),
      AllocationId: v.intersect([
        AllocationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Network Load Balancers] The allocation ID of the Elastic IP address for an internet-facing load balancer.',
          ),
        ),
      ]),
      PrivateIPv4Address: v.intersect([
        PrivateIPv4AddressSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Network Load Balancers] The private IPv4 address for an internal load balancer.',
          ),
        ),
      ]),
      IPv6Address: v.intersect([
        IPv6AddressSchema,
        v.pipe(v.any(), v.description('[Network Load Balancers] The IPv6 address.')),
      ]),
    }),
  ),
  v.description('Information about a subnet mapping.'),
)

export type SubnetMapping = v.InferOutput<typeof SubnetMappingSchema>

export const DuplicateLoadBalancerNameExceptionSchema = v.any()

export type DuplicateLoadBalancerNameException = v.InferOutput<
  typeof DuplicateLoadBalancerNameExceptionSchema
>

export const TooManyLoadBalancersExceptionSchema = v.any()

export type TooManyLoadBalancersException = v.InferOutput<
  typeof TooManyLoadBalancersExceptionSchema
>

export const SubnetNotFoundExceptionSchema = v.any()

export type SubnetNotFoundException = v.InferOutput<typeof SubnetNotFoundExceptionSchema>

export const InvalidSubnetExceptionSchema = v.any()

export type InvalidSubnetException = v.InferOutput<typeof InvalidSubnetExceptionSchema>

export const InvalidSecurityGroupExceptionSchema = v.any()

export type InvalidSecurityGroupException = v.InferOutput<
  typeof InvalidSecurityGroupExceptionSchema
>

export const InvalidSchemeExceptionSchema = v.any()

export type InvalidSchemeException = v.InferOutput<typeof InvalidSchemeExceptionSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const AllocationIdNotFoundExceptionSchema = v.any()

export type AllocationIdNotFoundException = v.InferOutput<
  typeof AllocationIdNotFoundExceptionSchema
>

export const AvailabilityZoneNotSupportedExceptionSchema = v.any()

export type AvailabilityZoneNotSupportedException = v.InferOutput<
  typeof AvailabilityZoneNotSupportedExceptionSchema
>

export const OperationNotPermittedExceptionSchema = v.any()

export type OperationNotPermittedException = v.InferOutput<
  typeof OperationNotPermittedExceptionSchema
>

export const RuleArnSchema = v.string()

export type RuleArn = v.InferOutput<typeof RuleArnSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const ConditionFieldNameSchema = v.pipe(v.string(), v.maxCodePoints(64))

export type ConditionFieldName = v.InferOutput<typeof ConditionFieldNameSchema>

export const StringValueSchema = v.string()

export type StringValue = v.InferOutput<typeof StringValueSchema>

export const ListOfStringSchema = v.array(StringValueSchema)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const HostHeaderConditionConfigSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a host header condition.'),
)

export type HostHeaderConditionConfig = v.InferOutput<typeof HostHeaderConditionConfigSchema>

export const PathPatternConditionConfigSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a path pattern condition.'),
)

export type PathPatternConditionConfig = v.InferOutput<typeof PathPatternConditionConfigSchema>

export const HttpHeaderConditionNameSchema = v.string()

export type HttpHeaderConditionName = v.InferOutput<typeof HttpHeaderConditionNameSchema>

export const HttpHeaderConditionConfigSchema = v.pipe(
  v.partial(
    v.object({
      HttpHeaderName: v.intersect([
        HttpHeaderConditionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.</p> <p>You can't use an HTTP header condition to specify the host header. Use <a>HostHeaderConditionConfig</a> to specify a host header condition.</p>",
          ),
        ),
      ]),
      Values: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The strings to compare against the value of the HTTP header. The maximum size of each string is 128 characters. The comparison strings are case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If the same header appears multiple times in the request, we search them in order until a match is found.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the value of the HTTP header. To require that all of the strings are a match, create one condition per string.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
  ),
)

export type HttpHeaderConditionConfig = v.InferOutput<typeof HttpHeaderConditionConfigSchema>

export const QueryStringKeyValuePairSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        StringValueSchema,
        v.pipe(v.any(), v.description('The key. You can omit the key.')),
      ]),
      Value: v.intersect([StringValueSchema, v.pipe(v.any(), v.description('The value.'))]),
    }),
  ),
  v.description('Information about a key/value pair.'),
)

export type QueryStringKeyValuePair = v.InferOutput<typeof QueryStringKeyValuePairSchema>

export const QueryStringKeyValuePairListSchema = v.array(QueryStringKeyValuePairSchema)

export type QueryStringKeyValuePairList = v.InferOutput<typeof QueryStringKeyValuePairListSchema>

export const QueryStringConditionConfigSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        QueryStringKeyValuePairListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
  ),
)

export type QueryStringConditionConfig = v.InferOutput<typeof QueryStringConditionConfigSchema>

export const HttpRequestMethodConditionConfigSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
  ),
)

export type HttpRequestMethodConditionConfig = v.InferOutput<
  typeof HttpRequestMethodConditionConfigSchema
>

export const SourceIpConditionConfigSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
  ),
)

export type SourceIpConditionConfig = v.InferOutput<typeof SourceIpConditionConfigSchema>

export const RuleConditionSchema = v.pipe(
  v.partial(
    v.object({
      Field: v.intersect([
        ConditionFieldNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The field in the HTTP request. The following are the possible values:</p> <ul> <li> <p> <code>http-header</code> </p> </li> <li> <p> <code>http-request-method</code> </p> </li> <li> <p> <code>host-header</code> </p> </li> <li> <p> <code>path-pattern</code> </p> </li> <li> <p> <code>query-string</code> </p> </li> <li> <p> <code>source-ip</code> </p> </li> </ul>',
          ),
        ),
      ]),
      Values: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The condition value. Specify only when <code>Field</code> is <code>host-header</code> or <code>path-pattern</code>. Alternatively, to specify multiple host names or multiple path patterns, use <code>HostHeaderConfig</code> or <code>PathPatternConfig</code>.</p> <p>If <code>Field</code> is <code>host-header</code> and you are not using <code>HostHeaderConfig</code>, you can specify a single host name (for example, my.example.com) in <code>Values</code>. A host name is case insensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>- .</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul> <p>If <code>Field</code> is <code>path-pattern</code> and you are not using <code>PathPatternConfig</code>, you can specify a single path pattern (for example, /img/*) in <code>Values</code>. A path pattern is case-sensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>_ - . $ / ~ " \' @ : +</p> </li> <li> <p>&amp; (using &amp;amp;)</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul>',
          ),
        ),
      ]),
      HostHeaderConfig: v.intersect([
        HostHeaderConditionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information for a host header condition. Specify only when <code>Field</code> is <code>host-header</code>.',
          ),
        ),
      ]),
      PathPatternConfig: v.intersect([
        PathPatternConditionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information for a path pattern condition. Specify only when <code>Field</code> is <code>path-pattern</code>.',
          ),
        ),
      ]),
      HttpHeaderConfig: v.intersect([
        HttpHeaderConditionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information for an HTTP header condition. Specify only when <code>Field</code> is <code>http-header</code>.',
          ),
        ),
      ]),
      QueryStringConfig: v.intersect([
        QueryStringConditionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information for a query string condition. Specify only when <code>Field</code> is <code>query-string</code>.',
          ),
        ),
      ]),
      HttpRequestMethodConfig: v.intersect([
        HttpRequestMethodConditionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information for an HTTP method condition. Specify only when <code>Field</code> is <code>http-request-method</code>.',
          ),
        ),
      ]),
      SourceIpConfig: v.intersect([
        SourceIpConditionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information for a source IP condition. Specify only when <code>Field</code> is <code>source-ip</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
  ),
)

export type RuleCondition = v.InferOutput<typeof RuleConditionSchema>

export const RuleConditionListSchema = v.array(RuleConditionSchema)

export type RuleConditionList = v.InferOutput<typeof RuleConditionListSchema>

export const IsDefaultSchema = v.boolean()

export type IsDefault = v.InferOutput<typeof IsDefaultSchema>

export const RuleSchema = v.pipe(
  v.partial(
    v.object({
      RuleArn: v.intersect([
        RuleArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
      ]),
      Priority: v.intersect([StringSchema, v.pipe(v.any(), v.description('The priority.'))]),
      Conditions: v.intersect([
        RuleConditionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The conditions. Each rule can include zero or one of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>, and zero or more of the following conditions: <code>http-header</code> and <code>query-string</code>.',
          ),
        ),
      ]),
      Actions: v.intersect([
        ActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions. Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>redirect</code>, or <code>fixed-response</code>, and it must be the last action to be performed.',
          ),
        ),
      ]),
      IsDefault: v.intersect([
        IsDefaultSchema,
        v.pipe(v.any(), v.description('Indicates whether this is the default rule.')),
      ]),
    }),
  ),
  v.description('Information about a rule.'),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const RulesSchema = v.array(RuleSchema)

export type Rules = v.InferOutput<typeof RulesSchema>

export const CreateRuleOutputSchema = v.pipe(
  v.partial(
    v.object({
      Rules: v.intersect([
        RulesSchema,
        v.pipe(v.any(), v.description('Information about the rule.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type CreateRuleOutput = v.InferOutput<typeof CreateRuleOutputSchema>

export const PriorityInUseExceptionSchema = v.any()

export type PriorityInUseException = v.InferOutput<typeof PriorityInUseExceptionSchema>

export const TooManyTargetGroupsExceptionSchema = v.any()

export type TooManyTargetGroupsException = v.InferOutput<typeof TooManyTargetGroupsExceptionSchema>

export const TooManyRulesExceptionSchema = v.any()

export type TooManyRulesException = v.InferOutput<typeof TooManyRulesExceptionSchema>

export const TargetGroupNameSchema = v.string()

export type TargetGroupName = v.InferOutput<typeof TargetGroupNameSchema>

export const HealthCheckPortSchema = v.string()

export type HealthCheckPort = v.InferOutput<typeof HealthCheckPortSchema>

export const HealthCheckEnabledSchema = v.boolean()

export type HealthCheckEnabled = v.InferOutput<typeof HealthCheckEnabledSchema>

export const HealthCheckIntervalSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(300),
)

export type HealthCheckIntervalSeconds = v.InferOutput<typeof HealthCheckIntervalSecondsSchema>

export const HealthCheckTimeoutSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(2),
  v.maxValue(120),
)

export type HealthCheckTimeoutSeconds = v.InferOutput<typeof HealthCheckTimeoutSecondsSchema>

export const HealthCheckThresholdCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(2),
  v.maxValue(10),
)

export type HealthCheckThresholdCount = v.InferOutput<typeof HealthCheckThresholdCountSchema>

export const PathSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Path = v.InferOutput<typeof PathSchema>

export const HttpCodeSchema = v.string()

export type HttpCode = v.InferOutput<typeof HttpCodeSchema>

export const GrpcCodeSchema = v.string()

export type GrpcCode = v.InferOutput<typeof GrpcCodeSchema>

export const MatcherSchema = v.pipe(
  v.partial(
    v.object({
      HttpCode: v.intersect([
        HttpCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
          ),
        ),
      ]),
      GrpcCode: v.intersect([
        GrpcCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
  ),
)

export type Matcher = v.InferOutput<typeof MatcherSchema>

export const LoadBalancerArnsSchema = v.array(LoadBalancerArnSchema)

export type LoadBalancerArns = v.InferOutput<typeof LoadBalancerArnsSchema>

export const TargetTypeEnumSchema = v.picklist(['instance', 'ip', 'lambda', 'alb'])

export type TargetTypeEnum = v.InferOutput<typeof TargetTypeEnumSchema>

export const ProtocolVersionSchema = v.string()

export type ProtocolVersion = v.InferOutput<typeof ProtocolVersionSchema>

export const TargetGroupIpAddressTypeEnumSchema = v.picklist(['ipv4', 'ipv6'])

export type TargetGroupIpAddressTypeEnum = v.InferOutput<typeof TargetGroupIpAddressTypeEnumSchema>

export const TargetGroupSchema = v.pipe(
  v.partial(
    v.object({
      TargetGroupArn: v.intersect([
        TargetGroupArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target group.')),
      ]),
      TargetGroupName: v.intersect([
        TargetGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the target group.')),
      ]),
      Protocol: v.intersect([
        ProtocolEnumSchema,
        v.pipe(v.any(), v.description('The protocol to use for routing traffic to the targets.')),
      ]),
      Port: v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port on which the targets are listening. Not used if the target is a Lambda function.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        VpcIdSchema,
        v.pipe(v.any(), v.description('The ID of the VPC for the targets.')),
      ]),
      HealthCheckProtocol: v.intersect([
        ProtocolEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The protocol to use to connect with the target. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
          ),
        ),
      ]),
      HealthCheckPort: v.intersect([
        HealthCheckPortSchema,
        v.pipe(v.any(), v.description('The port to use to connect with the target.')),
      ]),
      HealthCheckEnabled: v.intersect([
        HealthCheckEnabledSchema,
        v.pipe(v.any(), v.description('Indicates whether health checks are enabled.')),
      ]),
      HealthCheckIntervalSeconds: v.intersect([
        HealthCheckIntervalSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The approximate amount of time, in seconds, between health checks of an individual target.',
          ),
        ),
      ]),
      HealthCheckTimeoutSeconds: v.intersect([
        HealthCheckTimeoutSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time, in seconds, during which no response means a failed health check.',
          ),
        ),
      ]),
      HealthyThresholdCount: v.intersect([
        HealthCheckThresholdCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of consecutive health checks successes required before considering an unhealthy target healthy.',
          ),
        ),
      ]),
      UnhealthyThresholdCount: v.intersect([
        HealthCheckThresholdCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of consecutive health check failures required before considering the target unhealthy.',
          ),
        ),
      ]),
      HealthCheckPath: v.intersect([
        PathSchema,
        v.pipe(v.any(), v.description('The destination for health checks on the targets.')),
      ]),
      Matcher: v.intersect([
        MatcherSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP or gRPC codes to use when checking for a successful response from a target.',
          ),
        ),
      ]),
      LoadBalancerArns: v.intersect([
        LoadBalancerArnsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARN) of the load balancers that route traffic to this target group.',
          ),
        ),
      ]),
      TargetType: v.intersect([
        TargetTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of target that you must specify when registering targets with this target group. The possible values are <code>instance</code> (register targets by instance ID), <code>ip</code> (register targets by IP address), <code>lambda</code> (register a single Lambda function as a target), or <code>alb</code> (register a single Application Load Balancer as a target).',
          ),
        ),
      ]),
      ProtocolVersion: v.intersect([
        ProtocolVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '[HTTP/HTTPS protocol] The protocol version. The possible values are <code>GRPC</code>, <code>HTTP1</code>, and <code>HTTP2</code>.',
          ),
        ),
      ]),
      IpAddressType: v.intersect([
        TargetGroupIpAddressTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of IP address used for this target group. The possible values are <code>ipv4</code> and <code>ipv6</code>. This is an optional parameter. If not specified, the IP address type defaults to <code>ipv4</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a target group.'),
)

export type TargetGroup = v.InferOutput<typeof TargetGroupSchema>

export const TargetGroupsSchema = v.array(TargetGroupSchema)

export type TargetGroups = v.InferOutput<typeof TargetGroupsSchema>

export const CreateTargetGroupOutputSchema = v.pipe(
  v.partial(
    v.object({
      TargetGroups: v.intersect([
        TargetGroupsSchema,
        v.pipe(v.any(), v.description('Information about the target group.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type CreateTargetGroupOutput = v.InferOutput<typeof CreateTargetGroupOutputSchema>

export const DuplicateTargetGroupNameExceptionSchema = v.any()

export type DuplicateTargetGroupNameException = v.InferOutput<
  typeof DuplicateTargetGroupNameExceptionSchema
>

export const DeleteListenerOutputSchema = v.partial(v.object({}))

export type DeleteListenerOutput = v.InferOutput<typeof DeleteListenerOutputSchema>

export const DeleteLoadBalancerOutputSchema = v.partial(v.object({}))

export type DeleteLoadBalancerOutput = v.InferOutput<typeof DeleteLoadBalancerOutputSchema>

export const DeleteRuleOutputSchema = v.partial(v.object({}))

export type DeleteRuleOutput = v.InferOutput<typeof DeleteRuleOutputSchema>

export const DeleteTargetGroupOutputSchema = v.partial(v.object({}))

export type DeleteTargetGroupOutput = v.InferOutput<typeof DeleteTargetGroupOutputSchema>

export const DeregisterTargetsOutputSchema = v.partial(v.object({}))

export type DeregisterTargetsOutput = v.InferOutput<typeof DeregisterTargetsOutputSchema>

export const TargetIdSchema = v.string()

export type TargetId = v.InferOutput<typeof TargetIdSchema>

export const TargetDescriptionSchema = v.pipe(
  v.object({
    Id: v.intersect([
      TargetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
        ),
      ),
    ]),
    Port: v.optional(
      v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
          ),
        ),
      ]),
    ),
    AvailabilityZone: v.optional(
      v.intersect([
        ZoneNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about a target.'),
)

export type TargetDescription = v.InferOutput<typeof TargetDescriptionSchema>

export const InvalidTargetExceptionSchema = v.any()

export type InvalidTargetException = v.InferOutput<typeof InvalidTargetExceptionSchema>

export const NameSchema = v.string()

export type Name = v.InferOutput<typeof NameSchema>

export const MaxSchema = v.string()

export type Max = v.InferOutput<typeof MaxSchema>

export const LimitSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the limit. The possible values are:</p> <ul> <li> <p>application-load-balancers</p> </li> <li> <p>condition-values-per-alb-rule</p> </li> <li> <p>condition-wildcards-per-alb-rule</p> </li> <li> <p>gateway-load-balancers</p> </li> <li> <p>gateway-load-balancers-per-vpc</p> </li> <li> <p>geneve-target-groups</p> </li> <li> <p>listeners-per-application-load-balancer</p> </li> <li> <p>listeners-per-network-load-balancer</p> </li> <li> <p>network-load-balancers</p> </li> <li> <p>rules-per-application-load-balancer</p> </li> <li> <p>target-groups</p> </li> <li> <p>target-groups-per-action-on-application-load-balancer</p> </li> <li> <p>target-groups-per-action-on-network-load-balancer</p> </li> <li> <p>target-groups-per-application-load-balancer</p> </li> <li> <p>targets-per-application-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-gateway-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-network-load-balancer</p> </li> <li> <p>targets-per-network-load-balancer</p> </li> </ul>',
          ),
        ),
      ]),
      Max: v.intersect([
        MaxSchema,
        v.pipe(v.any(), v.description('The maximum value of the limit.')),
      ]),
    }),
  ),
  v.description(
    'Information about an Elastic Load Balancing resource limit for your Amazon Web Services account.',
  ),
)

export type Limit = v.InferOutput<typeof LimitSchema>

export const LimitsSchema = v.array(LimitSchema)

export type Limits = v.InferOutput<typeof LimitsSchema>

export const MarkerSchema = v.string()

export type Marker = v.InferOutput<typeof MarkerSchema>

export const DescribeAccountLimitsOutputSchema = v.partial(
  v.object({
    Limits: v.intersect([
      LimitsSchema,
      v.pipe(v.any(), v.description('Information about the limits.')),
    ]),
    NextMarker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
        ),
      ),
    ]),
  }),
)

export type DescribeAccountLimitsOutput = v.InferOutput<typeof DescribeAccountLimitsOutputSchema>

export const DescribeListenerCertificatesOutputSchema = v.partial(
  v.object({
    Certificates: v.intersect([
      CertificateListSchema,
      v.pipe(v.any(), v.description('Information about the certificates.')),
    ]),
    NextMarker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
        ),
      ),
    ]),
  }),
)

export type DescribeListenerCertificatesOutput = v.InferOutput<
  typeof DescribeListenerCertificatesOutputSchema
>

export const DescribeListenersOutputSchema = v.pipe(
  v.partial(
    v.object({
      Listeners: v.intersect([
        ListenersSchema,
        v.pipe(v.any(), v.description('Information about the listeners.')),
      ]),
      NextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type DescribeListenersOutput = v.InferOutput<typeof DescribeListenersOutputSchema>

export const LoadBalancerAttributeKeySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9._]+$/),
  v.maxCodePoints(256),
)

export type LoadBalancerAttributeKey = v.InferOutput<typeof LoadBalancerAttributeKeySchema>

export const LoadBalancerAttributeValueSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type LoadBalancerAttributeValue = v.InferOutput<typeof LoadBalancerAttributeValueSchema>

export const LoadBalancerAttributeSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        LoadBalancerAttributeKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the attribute.</p> <p>The following attributes are supported by all load balancers:</p> <ul> <li> <p> <code>deletion_protection.enabled</code> - Indicates whether deletion protection is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>load_balancing.cross_zone.enabled</code> - Indicates whether cross-zone load balancing is enabled. The possible values are <code>true</code> and <code>false</code>. The default for Network Load Balancers and Gateway Load Balancers is <code>false</code>. The default for Application Load Balancers is <code>true</code>, and cannot be changed.</p> </li> </ul> <p>The following attributes are supported by both Application Load Balancers and Network Load Balancers:</p> <ul> <li> <p> <code>access_logs.s3.enabled</code> - Indicates whether access logs are enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>access_logs.s3.bucket</code> - The name of the S3 bucket for the access logs. This attribute is required if access logs are enabled. The bucket must exist in the same region as the load balancer and have a bucket policy that grants Elastic Load Balancing permissions to write to the bucket.</p> </li> <li> <p> <code>access_logs.s3.prefix</code> - The prefix for the location in the S3 bucket for the access logs.</p> </li> <li> <p> <code>ipv6.deny_all_igw_traffic</code> - Blocks internet gateway (IGW) access to the load balancer. It is set to <code>false</code> for internet-facing load balancers and <code>true</code> for internal load balancers, preventing unintended access to your internal load balancer through an internet gateway.</p> </li> </ul> <p>The following attributes are supported by only Application Load Balancers:</p> <ul> <li> <p> <code>idle_timeout.timeout_seconds</code> - The idle timeout value, in seconds. The valid range is 1-4000 seconds. The default is 60 seconds.</p> </li> <li> <p> <code>routing.http.desync_mitigation_mode</code> - Determines how the load balancer handles requests that might pose a security risk to your application. The possible values are <code>monitor</code>, <code>defensive</code>, and <code>strictest</code>. The default is <code>defensive</code>.</p> </li> <li> <p> <code>routing.http.drop_invalid_header_fields.enabled</code> - Indicates whether HTTP headers with invalid header fields are removed by the load balancer (<code>true</code>) or routed to targets (<code>false</code>). The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.preserve_host_header.enabled</code> - Indicates whether the Application Load Balancer should preserve the <code>Host</code> header in the HTTP request and send it to the target without any change. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.x_amzn_tls_version_and_cipher_suite.enabled</code> - Indicates whether the two headers (<code>x-amzn-tls-version</code> and <code>x-amzn-tls-cipher-suite</code>), which contain information about the negotiated TLS version and cipher suite, are added to the client request before sending it to the target. The <code>x-amzn-tls-version</code> header has information about the TLS protocol version negotiated with the client, and the <code>x-amzn-tls-cipher-suite</code> header has information about the cipher suite negotiated with the client. Both headers are in OpenSSL format. The possible values for the attribute are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.xff_client_port.enabled</code> - Indicates whether the <code>X-Forwarded-For</code> header should preserve the source port that the client used to connect to the load balancer. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.xff_header_processing.mode</code> - Enables you to modify, preserve, or remove the <code>X-Forwarded-For</code> header in the HTTP request before the Application Load Balancer sends the request to the target. The possible values are <code>append</code>, <code>preserve</code>, and <code>remove</code>. The default is <code>append</code>.</p> <ul> <li> <p>If the value is <code>append</code>, the Application Load Balancer adds the client IP address (of the last hop) to the <code>X-Forwarded-For</code> header in the HTTP request before it sends it to targets.</p> </li> <li> <p>If the value is <code>preserve</code> the Application Load Balancer preserves the <code>X-Forwarded-For</code> header in the HTTP request, and sends it to targets without any change.</p> </li> <li> <p>If the value is <code>remove</code>, the Application Load Balancer removes the <code>X-Forwarded-For</code> header in the HTTP request before it sends it to targets.</p> </li> </ul> </li> <li> <p> <code>routing.http2.enabled</code> - Indicates whether HTTP/2 is enabled. The possible values are <code>true</code> and <code>false</code>. The default is <code>true</code>. Elastic Load Balancing requires that message header names contain only alphanumeric characters and hyphens.</p> </li> <li> <p> <code>waf.fail_open.enabled</code> - Indicates whether to allow a WAF-enabled load balancer to route requests to targets if it is unable to forward the request to Amazon Web Services WAF. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      Value: v.intersect([
        LoadBalancerAttributeValueSchema,
        v.pipe(v.any(), v.description('The value of the attribute.')),
      ]),
    }),
  ),
  v.description('Information about a load balancer attribute.'),
)

export type LoadBalancerAttribute = v.InferOutput<typeof LoadBalancerAttributeSchema>

export const LoadBalancerAttributesSchema = v.pipe(
  v.array(LoadBalancerAttributeSchema),
  v.maxLength(20),
)

export type LoadBalancerAttributes = v.InferOutput<typeof LoadBalancerAttributesSchema>

export const DescribeLoadBalancerAttributesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        LoadBalancerAttributesSchema,
        v.pipe(v.any(), v.description('Information about the load balancer attributes.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        Attributes: [
          { Key: 'access_logs.s3.enabled', Value: 'false' },
          { Key: 'idle_timeout.timeout_seconds', Value: '60' },
          { Key: 'access_logs.s3.prefix', Value: '' },
          { Key: 'deletion_protection.enabled', Value: 'false' },
          { Key: 'access_logs.s3.bucket', Value: '' },
        ],
      },
    ],
  }),
)

export type DescribeLoadBalancerAttributesOutput = v.InferOutput<
  typeof DescribeLoadBalancerAttributesOutputSchema
>

export const DescribeLoadBalancersOutputSchema = v.pipe(
  v.partial(
    v.object({
      LoadBalancers: v.intersect([
        LoadBalancersSchema,
        v.pipe(v.any(), v.description('Information about the load balancers.')),
      ]),
      NextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type DescribeLoadBalancersOutput = v.InferOutput<typeof DescribeLoadBalancersOutputSchema>

export const DescribeRulesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Rules: v.intersect([
        RulesSchema,
        v.pipe(v.any(), v.description('Information about the rules.')),
      ]),
      NextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type DescribeRulesOutput = v.InferOutput<typeof DescribeRulesOutputSchema>

export const SslProtocolSchema = v.string()

export type SslProtocol = v.InferOutput<typeof SslProtocolSchema>

export const SslProtocolsSchema = v.array(SslProtocolSchema)

export type SslProtocols = v.InferOutput<typeof SslProtocolsSchema>

export const CipherNameSchema = v.string()

export type CipherName = v.InferOutput<typeof CipherNameSchema>

export const CipherPrioritySchema = v.pipe(v.number(), v.integer())

export type CipherPriority = v.InferOutput<typeof CipherPrioritySchema>

export const CipherSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        CipherNameSchema,
        v.pipe(v.any(), v.description('The name of the cipher.')),
      ]),
      Priority: v.intersect([
        CipherPrioritySchema,
        v.pipe(v.any(), v.description('The priority of the cipher.')),
      ]),
    }),
  ),
  v.description('Information about a cipher used in a policy.'),
)

export type Cipher = v.InferOutput<typeof CipherSchema>

export const CiphersSchema = v.array(CipherSchema)

export type Ciphers = v.InferOutput<typeof CiphersSchema>

export const SslPolicySchema = v.pipe(
  v.partial(
    v.object({
      SslProtocols: v.intersect([
        SslProtocolsSchema,
        v.pipe(v.any(), v.description('The protocols.')),
      ]),
      Ciphers: v.intersect([CiphersSchema, v.pipe(v.any(), v.description('The ciphers.'))]),
      Name: v.intersect([
        SslPolicyNameSchema,
        v.pipe(v.any(), v.description('The name of the policy.')),
      ]),
      SupportedLoadBalancerTypes: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description(' The supported load balancers. ')),
      ]),
    }),
  ),
  v.description('Information about a policy used for SSL negotiation.'),
)

export type SslPolicy = v.InferOutput<typeof SslPolicySchema>

export const SslPoliciesSchema = v.array(SslPolicySchema)

export type SslPolicies = v.InferOutput<typeof SslPoliciesSchema>

export const DescribeSSLPoliciesOutputSchema = v.pipe(
  v.partial(
    v.object({
      SslPolicies: v.intersect([
        SslPoliciesSchema,
        v.pipe(v.any(), v.description('Information about the security policies.')),
      ]),
      NextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type DescribeSSLPoliciesOutput = v.InferOutput<typeof DescribeSSLPoliciesOutputSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1))

export type TagList = v.InferOutput<typeof TagListSchema>

export const TagDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Information about the tags.')),
      ]),
    }),
  ),
  v.description('The tags associated with a resource.'),
)

export type TagDescription = v.InferOutput<typeof TagDescriptionSchema>

export const TagDescriptionsSchema = v.array(TagDescriptionSchema)

export type TagDescriptions = v.InferOutput<typeof TagDescriptionsSchema>

export const DescribeTagsOutputSchema = v.pipe(
  v.partial(
    v.object({
      TagDescriptions: v.intersect([
        TagDescriptionsSchema,
        v.pipe(v.any(), v.description('Information about the tags.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type DescribeTagsOutput = v.InferOutput<typeof DescribeTagsOutputSchema>

export const TargetGroupAttributeKeySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9._]+$/),
  v.maxCodePoints(256),
)

export type TargetGroupAttributeKey = v.InferOutput<typeof TargetGroupAttributeKeySchema>

export const TargetGroupAttributeValueSchema = v.string()

export type TargetGroupAttributeValue = v.InferOutput<typeof TargetGroupAttributeValueSchema>

export const TargetGroupAttributeSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        TargetGroupAttributeKeySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the attribute.</p> <p>The following attributes are supported by all load balancers:</p> <ul> <li> <p> <code>deregistration_delay.timeout_seconds</code> - The amount of time, in seconds, for Elastic Load Balancing to wait before changing the state of a deregistering target from <code>draining</code> to <code>unused</code>. The range is 0-3600 seconds. The default value is 300 seconds. If the target is a Lambda function, this attribute is not supported.</p> </li> <li> <p> <code>stickiness.enabled</code> - Indicates whether target stickiness is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>stickiness.type</code> - Indicates the type of stickiness. The possible values are:</p> <ul> <li> <p> <code>lb_cookie</code> and <code>app_cookie</code> for Application Load Balancers.</p> </li> <li> <p> <code>source_ip</code> for Network Load Balancers.</p> </li> <li> <p> <code>source_ip_dest_ip</code> and <code>source_ip_dest_ip_proto</code> for Gateway Load Balancers.</p> </li> </ul> </li> </ul> <p>The following attributes are supported by Application Load Balancers and Network Load Balancers:</p> <ul> <li> <p> <code>load_balancing.cross_zone.enabled</code> - Indicates whether cross zone load balancing is enabled. The value is <code>true</code>, <code>false</code> or <code>use_load_balancer_configuration</code>. The default is <code>use_load_balancer_configuration</code>.</p> </li> <li> <p> <code>target_group_health.dns_failover.minimum_healthy_targets.count</code> - The minimum number of targets that must be healthy. If the number of healthy targets is below this value, mark the zone as unhealthy in DNS, so that traffic is routed only to healthy zones. The possible values are <code>off</code> or an integer from 1 to the maximum number of targets. The default is <code>off</code>.</p> </li> <li> <p> <code>target_group_health.dns_failover.minimum_healthy_targets.percentage</code> - The minimum percentage of targets that must be healthy. If the percentage of healthy targets is below this value, mark the zone as unhealthy in DNS, so that traffic is routed only to healthy zones. The possible values are <code>off</code> or an integer from 1 to 100. The default is <code>off</code>.</p> </li> <li> <p> <code>target_group_health.unhealthy_state_routing.minimum_healthy_targets.count</code> - The minimum number of targets that must be healthy. If the number of healthy targets is below this value, send traffic to all targets, including unhealthy targets. The possible values are 1 to the maximum number of targets. The default is 1.</p> </li> <li> <p> <code>target_group_health.unhealthy_state_routing.minimum_healthy_targets.percentage</code> - The minimum percentage of targets that must be healthy. If the percentage of healthy targets is below this value, send traffic to all targets, including unhealthy targets. The possible values are <code>off</code> or an integer from 1 to 100. The default is <code>off</code>.</p> </li> </ul> <p>The following attributes are supported only if the load balancer is an Application Load Balancer and the target is an instance or an IP address:</p> <ul> <li> <p> <code>load_balancing.algorithm.type</code> - The load balancing algorithm determines how the load balancer selects targets when routing requests. The value is <code>round_robin</code> or <code>least_outstanding_requests</code>. The default is <code>round_robin</code>.</p> </li> <li> <p> <code>slow_start.duration_seconds</code> - The time period, in seconds, during which a newly registered target receives an increasing share of the traffic to the target group. After this time period ends, the target receives its full share of traffic. The range is 30-900 seconds (15 minutes). The default is 0 seconds (disabled).</p> </li> <li> <p> <code>stickiness.app_cookie.cookie_name</code> - Indicates the name of the application-based cookie. Names that start with the following prefixes are not allowed: <code>AWSALB</code>, <code>AWSALBAPP</code>, and <code>AWSALBTG</code>; they're reserved for use by the load balancer.</p> </li> <li> <p> <code>stickiness.app_cookie.duration_seconds</code> - The time period, in seconds, during which requests from a client should be routed to the same target. After this time period expires, the application-based cookie is considered stale. The range is 1 second to 1 week (604800 seconds). The default value is 1 day (86400 seconds).</p> </li> <li> <p> <code>stickiness.lb_cookie.duration_seconds</code> - The time period, in seconds, during which requests from a client should be routed to the same target. After this time period expires, the load balancer-generated cookie is considered stale. The range is 1 second to 1 week (604800 seconds). The default value is 1 day (86400 seconds). </p> </li> </ul> <p>The following attribute is supported only if the load balancer is an Application Load Balancer and the target is a Lambda function:</p> <ul> <li> <p> <code>lambda.multi_value_headers.enabled</code> - Indicates whether the request and response headers that are exchanged between the load balancer and the Lambda function include arrays of values or strings. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>. If the value is <code>false</code> and the request contains a duplicate header field name or query parameter key, the load balancer uses the last value sent by the client.</p> </li> </ul> <p>The following attributes are supported only by Network Load Balancers:</p> <ul> <li> <p> <code>deregistration_delay.connection_termination.enabled</code> - Indicates whether the load balancer terminates connections at the end of the deregistration timeout. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>preserve_client_ip.enabled</code> - Indicates whether client IP preservation is enabled. The value is <code>true</code> or <code>false</code>. The default is disabled if the target group type is IP address and the target group protocol is TCP or TLS. Otherwise, the default is enabled. Client IP preservation cannot be disabled for UDP and TCP_UDP target groups.</p> </li> <li> <p> <code>proxy_protocol_v2.enabled</code> - Indicates whether Proxy Protocol version 2 is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>. </p> </li> </ul> <p>The following attributes are supported only by Gateway Load Balancers:</p> <ul> <li> <p> <code>target_failover.on_deregistration</code> - Indicates how the Gateway Load Balancer handles existing flows when a target is deregistered. The possible values are <code>rebalance</code> and <code>no_rebalance</code>. The default is <code>no_rebalance</code>. The two attributes (<code>target_failover.on_deregistration</code> and <code>target_failover.on_unhealthy</code>) can't be set independently. The value you set for both attributes must be the same. </p> </li> <li> <p> <code>target_failover.on_unhealthy</code> - Indicates how the Gateway Load Balancer handles existing flows when a target is unhealthy. The possible values are <code>rebalance</code> and <code>no_rebalance</code>. The default is <code>no_rebalance</code>. The two attributes (<code>target_failover.on_deregistration</code> and <code>target_failover.on_unhealthy</code>) cannot be set independently. The value you set for both attributes must be the same. </p> </li> </ul>",
          ),
        ),
      ]),
      Value: v.intersect([
        TargetGroupAttributeValueSchema,
        v.pipe(v.any(), v.description('The value of the attribute.')),
      ]),
    }),
  ),
  v.description('Information about a target group attribute.'),
)

export type TargetGroupAttribute = v.InferOutput<typeof TargetGroupAttributeSchema>

export const TargetGroupAttributesSchema = v.array(TargetGroupAttributeSchema)

export type TargetGroupAttributes = v.InferOutput<typeof TargetGroupAttributesSchema>

export const DescribeTargetGroupAttributesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        TargetGroupAttributesSchema,
        v.pipe(v.any(), v.description('Information about the target group attributes')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        Attributes: [
          { Key: 'stickiness.enabled', Value: 'false' },
          { Key: 'deregistration_delay.timeout_seconds', Value: '300' },
          { Key: 'stickiness.type', Value: 'lb_cookie' },
          { Key: 'stickiness.lb_cookie.duration_seconds', Value: '86400' },
        ],
      },
    ],
  }),
)

export type DescribeTargetGroupAttributesOutput = v.InferOutput<
  typeof DescribeTargetGroupAttributesOutputSchema
>

export const DescribeTargetGroupsOutputSchema = v.pipe(
  v.partial(
    v.object({
      TargetGroups: v.intersect([
        TargetGroupsSchema,
        v.pipe(v.any(), v.description('Information about the target groups.')),
      ]),
      NextMarker: v.intersect([
        MarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type DescribeTargetGroupsOutput = v.InferOutput<typeof DescribeTargetGroupsOutputSchema>

export const TargetHealthStateEnumSchema = v.picklist([
  'initial',
  'healthy',
  'unhealthy',
  'unused',
  'draining',
  'unavailable',
])

export type TargetHealthStateEnum = v.InferOutput<typeof TargetHealthStateEnumSchema>

export const TargetHealthReasonEnumSchema = v.picklist([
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
])

export type TargetHealthReasonEnum = v.InferOutput<typeof TargetHealthReasonEnumSchema>

export const DescriptionSchema = v.string()

export type Description = v.InferOutput<typeof DescriptionSchema>

export const TargetHealthSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        TargetHealthStateEnumSchema,
        v.pipe(v.any(), v.description('The state of the target.')),
      ]),
      Reason: v.intersect([
        TargetHealthReasonEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The reason code.</p> <p>If the target state is <code>healthy</code>, a reason code is not provided.</p> <p>If the target state is <code>initial</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Elb.RegistrationInProgress</code> - The target is in the process of being registered with the load balancer.</p> </li> <li> <p> <code>Elb.InitialHealthChecking</code> - The load balancer is still sending the target the minimum number of health checks required to determine its health status.</p> </li> </ul> <p>If the target state is <code>unhealthy</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Target.ResponseCodeMismatch</code> - The health checks did not return an expected HTTP code. Applies only to Application Load Balancers and Gateway Load Balancers.</p> </li> <li> <p> <code>Target.Timeout</code> - The health check requests timed out. Applies only to Application Load Balancers and Gateway Load Balancers.</p> </li> <li> <p> <code>Target.FailedHealthChecks</code> - The load balancer received an error while establishing a connection to the target or the target response was malformed.</p> </li> <li> <p> <code>Elb.InternalError</code> - The health checks failed due to an internal error. Applies only to Application Load Balancers.</p> </li> </ul> <p>If the target state is <code>unused</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Target.NotRegistered</code> - The target is not registered with the target group.</p> </li> <li> <p> <code>Target.NotInUse</code> - The target group is not used by any load balancer or the target is in an Availability Zone that is not enabled for its load balancer.</p> </li> <li> <p> <code>Target.InvalidState</code> - The target is in the stopped or terminated state.</p> </li> <li> <p> <code>Target.IpUnusable</code> - The target IP address is reserved for use by a load balancer.</p> </li> </ul> <p>If the target state is <code>draining</code>, the reason code can be the following value:</p> <ul> <li> <p> <code>Target.DeregistrationInProgress</code> - The target is in the process of being deregistered and the deregistration delay period has not expired.</p> </li> </ul> <p>If the target state is <code>unavailable</code>, the reason code can be the following value:</p> <ul> <li> <p> <code>Target.HealthCheckDisabled</code> - Health checks are disabled for the target group. Applies only to Application Load Balancers.</p> </li> <li> <p> <code>Elb.InternalError</code> - Target health is unavailable due to an internal error. Applies only to Network Load Balancers.</p> </li> </ul>',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the target health that provides additional details. If the state is <code>healthy</code>, a description is not provided.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the current health of a target.'),
)

export type TargetHealth = v.InferOutput<typeof TargetHealthSchema>

export const TargetHealthDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Target: v.intersect([
        TargetDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the target.')),
      ]),
      HealthCheckPort: v.intersect([
        HealthCheckPortSchema,
        v.pipe(v.any(), v.description('The port to use to connect with the target.')),
      ]),
      TargetHealth: v.intersect([
        TargetHealthSchema,
        v.pipe(v.any(), v.description('The health information for the target.')),
      ]),
    }),
  ),
  v.description('Information about the health of a target.'),
)

export type TargetHealthDescription = v.InferOutput<typeof TargetHealthDescriptionSchema>

export const TargetHealthDescriptionsSchema = v.array(TargetHealthDescriptionSchema)

export type TargetHealthDescriptions = v.InferOutput<typeof TargetHealthDescriptionsSchema>

export const DescribeTargetHealthOutputSchema = v.pipe(
  v.partial(
    v.object({
      TargetHealthDescriptions: v.intersect([
        TargetHealthDescriptionsSchema,
        v.pipe(v.any(), v.description('Information about the health of the targets.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        TargetHealthDescriptions: [
          {
            HealthCheckPort: '80',
            Target: { Id: 'i-0f76fade', Port: 80 },
            TargetHealth: { State: 'healthy' },
          },
        ],
      },
    ],
  }),
)

export type DescribeTargetHealthOutput = v.InferOutput<typeof DescribeTargetHealthOutputSchema>

export const HealthUnavailableExceptionSchema = v.any()

export type HealthUnavailableException = v.InferOutput<typeof HealthUnavailableExceptionSchema>

export const ModifyListenerOutputSchema = v.pipe(
  v.partial(
    v.object({
      Listeners: v.intersect([
        ListenersSchema,
        v.pipe(v.any(), v.description('Information about the modified listener.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type ModifyListenerOutput = v.InferOutput<typeof ModifyListenerOutputSchema>

export const ModifyLoadBalancerAttributesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        LoadBalancerAttributesSchema,
        v.pipe(v.any(), v.description('Information about the load balancer attributes.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        Attributes: [
          { Key: 'access_logs.s3.enabled', Value: 'true' },
          { Key: 'access_logs.s3.bucket', Value: 'my-load-balancer-logs' },
          { Key: 'access_logs.s3.prefix', Value: 'myapp' },
          { Key: 'idle_timeout.timeout_seconds', Value: '60' },
          { Key: 'deletion_protection.enabled', Value: 'false' },
        ],
      },
    ],
  }),
)

export type ModifyLoadBalancerAttributesOutput = v.InferOutput<
  typeof ModifyLoadBalancerAttributesOutputSchema
>

export const ModifyRuleOutputSchema = v.pipe(
  v.partial(
    v.object({
      Rules: v.intersect([
        RulesSchema,
        v.pipe(v.any(), v.description('Information about the modified rule.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type ModifyRuleOutput = v.InferOutput<typeof ModifyRuleOutputSchema>

export const ModifyTargetGroupOutputSchema = v.pipe(
  v.partial(
    v.object({
      TargetGroups: v.intersect([
        TargetGroupsSchema,
        v.pipe(v.any(), v.description('Information about the modified target group.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type ModifyTargetGroupOutput = v.InferOutput<typeof ModifyTargetGroupOutputSchema>

export const ModifyTargetGroupAttributesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        TargetGroupAttributesSchema,
        v.pipe(v.any(), v.description('Information about the attributes.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        Attributes: [
          { Key: 'stickiness.enabled', Value: 'false' },
          { Key: 'deregistration_delay.timeout_seconds', Value: '600' },
          { Key: 'stickiness.type', Value: 'lb_cookie' },
          { Key: 'stickiness.lb_cookie.duration_seconds', Value: '86400' },
        ],
      },
    ],
  }),
)

export type ModifyTargetGroupAttributesOutput = v.InferOutput<
  typeof ModifyTargetGroupAttributesOutputSchema
>

export const RegisterTargetsOutputSchema = v.partial(v.object({}))

export type RegisterTargetsOutput = v.InferOutput<typeof RegisterTargetsOutputSchema>

export const RemoveListenerCertificatesOutputSchema = v.partial(v.object({}))

export type RemoveListenerCertificatesOutput = v.InferOutput<
  typeof RemoveListenerCertificatesOutputSchema
>

export const RemoveTagsOutputSchema = v.partial(v.object({}))

export type RemoveTagsOutput = v.InferOutput<typeof RemoveTagsOutputSchema>

export const SetIpAddressTypeOutputSchema = v.partial(
  v.object({
    IpAddressType: v.intersect([
      IpAddressTypeSchema,
      v.pipe(v.any(), v.description('The IP address type.')),
    ]),
  }),
)

export type SetIpAddressTypeOutput = v.InferOutput<typeof SetIpAddressTypeOutputSchema>

export const SetRulePrioritiesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Rules: v.intersect([
        RulesSchema,
        v.pipe(v.any(), v.description('Information about the rules.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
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
    ],
  }),
)

export type SetRulePrioritiesOutput = v.InferOutput<typeof SetRulePrioritiesOutputSchema>

export const RulePrioritySchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000))

export type RulePriority = v.InferOutput<typeof RulePrioritySchema>

export const RulePriorityPairSchema = v.pipe(
  v.partial(
    v.object({
      RuleArn: v.intersect([
        RuleArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
      ]),
      Priority: v.intersect([
        RulePrioritySchema,
        v.pipe(v.any(), v.description('The rule priority.')),
      ]),
    }),
  ),
  v.description('Information about the priorities for the rules for a listener.'),
)

export type RulePriorityPair = v.InferOutput<typeof RulePriorityPairSchema>

export const SetSecurityGroupsOutputSchema = v.pipe(
  v.partial(
    v.object({
      SecurityGroupIds: v.intersect([
        SecurityGroupsSchema,
        v.pipe(
          v.any(),
          v.description('The IDs of the security groups associated with the load balancer.'),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ SecurityGroupIds: ['sg-5943793c'] }] }),
)

export type SetSecurityGroupsOutput = v.InferOutput<typeof SetSecurityGroupsOutputSchema>

export const SetSubnetsOutputSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(v.any(), v.description('Information about the subnets.')),
      ]),
      IpAddressType: v.intersect([
        IpAddressTypeSchema,
        v.pipe(v.any(), v.description('[Network Load Balancers] The IP address type.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        AvailabilityZones: [
          { SubnetId: 'subnet-8360a9e7', ZoneName: 'us-west-2a' },
          { SubnetId: 'subnet-b7d581c0', ZoneName: 'us-west-2b' },
        ],
      },
    ],
  }),
)

export type SetSubnetsOutput = v.InferOutput<typeof SetSubnetsOutputSchema>

export const AddListenerCertificatesInputSchema = v.object({
  ListenerArn: v.intersect([
    ListenerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
  ]),
  Certificates: v.intersect([
    CertificateListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The certificate to add. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
      ),
    ),
  ]),
})

export type AddListenerCertificatesInput = v.InferOutput<typeof AddListenerCertificatesInputSchema>

export const ResourceArnsSchema = v.array(ResourceArnSchema)

export type ResourceArns = v.InferOutput<typeof ResourceArnsSchema>

export const AddTagsInputSchema = v.object({
  ResourceArns: v.intersect([
    ResourceArnsSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
  Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags.'))]),
})

export type AddTagsInput = v.InferOutput<typeof AddTagsInputSchema>

export const AuthenticateCognitoActionAuthenticationRequestParamNameSchema = v.string()

export type AuthenticateCognitoActionAuthenticationRequestParamName = v.InferOutput<
  typeof AuthenticateCognitoActionAuthenticationRequestParamNameSchema
>

export const AuthenticateOidcActionAuthenticationRequestParamNameSchema = v.string()

export type AuthenticateOidcActionAuthenticationRequestParamName = v.InferOutput<
  typeof AuthenticateOidcActionAuthenticationRequestParamNameSchema
>

export const CreateListenerInputSchema = v.object({
  LoadBalancerArn: v.intersect([
    LoadBalancerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
  ]),
  Protocol: v.optional(
    v.intersect([
      ProtocolEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol for connections from clients to the load balancer. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, and TCP_UDP. You can’t specify the UDP or TCP_UDP protocol if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.',
        ),
      ),
    ]),
  ),
  Port: v.optional(
    v.intersect([
      PortSchema,
      v.pipe(
        v.any(),
        v.description(
          'The port on which the load balancer is listening. You cannot specify a port for a Gateway Load Balancer.',
        ),
      ),
    ]),
  ),
  SslPolicy: v.optional(
    v.intersect([
      SslPolicyNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  Certificates: v.optional(
    v.intersect([
      CertificateListSchema,
      v.pipe(
        v.any(),
        v.description(
          '[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
        ),
      ),
    ]),
  ),
  DefaultActions: v.intersect([
    ActionsSchema,
    v.pipe(v.any(), v.description('The actions for the default rule.')),
  ]),
  AlpnPolicy: v.optional(
    v.intersect([
      AlpnPolicyNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to assign to the listener.')),
    ]),
  ),
})

export type CreateListenerInput = v.InferOutput<typeof CreateListenerInputSchema>

export const SubnetsSchema = v.array(SubnetIdSchema)

export type Subnets = v.InferOutput<typeof SubnetsSchema>

export const SubnetMappingsSchema = v.array(SubnetMappingSchema)

export type SubnetMappings = v.InferOutput<typeof SubnetMappingsSchema>

export const CreateLoadBalancerInputSchema = v.object({
  Name: v.intersect([
    LoadBalancerNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the load balancer.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, must not begin or end with a hyphen, and must not begin with "internal-".</p>',
      ),
    ),
  ]),
  Subnets: v.optional(
    v.intersect([
      SubnetsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both. To specify an Elastic IP address, specify subnet mappings instead of subnets.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones.</p>',
        ),
      ),
    ]),
  ),
  SubnetMappings: v.optional(
    v.intersect([
      SubnetMappingsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p>',
        ),
      ),
    ]),
  ),
  SecurityGroups: v.optional(
    v.intersect([
      SecurityGroupsSchema,
      v.pipe(
        v.any(),
        v.description(
          '[Application Load Balancers] The IDs of the security groups for the load balancer.',
        ),
      ),
    ]),
  ),
  Scheme: v.optional(
    v.intersect([
      LoadBalancerSchemeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes. Therefore, Internet-facing load balancers can route requests from clients over the internet.</p> <p>The nodes of an internal load balancer have only private IP addresses. The DNS name of an internal load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore, internal load balancers can route requests only from clients with access to the VPC for the load balancer.</p> <p>The default is an Internet-facing load balancer.</p> <p>You cannot specify a scheme for a Gateway Load Balancer.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to assign to the load balancer.')),
    ]),
  ),
  Type: v.optional(
    v.intersect([
      LoadBalancerTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description('The type of load balancer. The default is <code>application</code>.'),
      ),
    ]),
  ),
  IpAddressType: v.optional(
    v.intersect([
      IpAddressTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). ',
        ),
      ),
    ]),
  ),
  CustomerOwnedIpv4Pool: v.optional(
    v.intersect([
      CustomerOwnedIpv4PoolSchema,
      v.pipe(
        v.any(),
        v.description(
          '[Application Load Balancers on Outposts] The ID of the customer-owned address pool (CoIP pool).',
        ),
      ),
    ]),
  ),
})

export type CreateLoadBalancerInput = v.InferOutput<typeof CreateLoadBalancerInputSchema>

export const CreateRuleInputSchema = v.object({
  ListenerArn: v.intersect([
    ListenerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
  ]),
  Conditions: v.intersect([
    RuleConditionListSchema,
    v.pipe(v.any(), v.description('The conditions.')),
  ]),
  Priority: v.intersect([
    RulePrioritySchema,
    v.pipe(
      v.any(),
      v.description(
        "The rule priority. A listener can't have multiple rules with the same priority.",
      ),
    ),
  ]),
  Actions: v.intersect([ActionsSchema, v.pipe(v.any(), v.description('The actions.'))]),
  Tags: v.optional(
    v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags to assign to the rule.'))]),
  ),
})

export type CreateRuleInput = v.InferOutput<typeof CreateRuleInputSchema>

export const CreateTargetGroupInputSchema = v.object({
  Name: v.intersect([
    TargetGroupNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the target group.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, and must not begin or end with a hyphen.</p>',
      ),
    ),
  ]),
  Protocol: v.optional(
    v.intersect([
      ProtocolEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol to use for routing traffic to the targets. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, or TCP_UDP. For Gateway Load Balancers, the supported protocol is GENEVE. A TCP_UDP listener must be associated with a TCP_UDP target group. If the target is a Lambda function, this parameter does not apply.',
        ),
      ),
    ]),
  ),
  ProtocolVersion: v.optional(
    v.intersect([
      ProtocolVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '[HTTP/HTTPS protocol] The protocol version. Specify <code>GRPC</code> to send requests to targets using gRPC. Specify <code>HTTP2</code> to send requests to targets using HTTP/2. The default is <code>HTTP1</code>, which sends requests to targets using HTTP/1.1.',
        ),
      ),
    ]),
  ),
  Port: v.optional(
    v.intersect([
      PortSchema,
      v.pipe(
        v.any(),
        v.description(
          'The port on which the targets receive traffic. This port is used unless you specify a port override when registering the target. If the target is a Lambda function, this parameter does not apply. If the protocol is GENEVE, the supported port is 6081.',
        ),
      ),
    ]),
  ),
  VpcId: v.optional(
    v.intersect([
      VpcIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the virtual private cloud (VPC). If the target is a Lambda function, this parameter does not apply. Otherwise, this parameter is required.',
        ),
      ),
    ]),
  ),
  HealthCheckProtocol: v.optional(
    v.intersect([
      ProtocolEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
        ),
      ),
    ]),
  ),
  HealthCheckPort: v.optional(
    v.intersect([
      HealthCheckPortSchema,
      v.pipe(
        v.any(),
        v.description(
          'The port the load balancer uses when performing health checks on targets. If the protocol is HTTP, HTTPS, TCP, TLS, UDP, or TCP_UDP, the default is <code>traffic-port</code>, which is the port on which each target receives traffic from the load balancer. If the protocol is GENEVE, the default is port 80.',
        ),
      ),
    ]),
  ),
  HealthCheckEnabled: v.optional(
    v.intersect([
      HealthCheckEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether health checks are enabled. If the target type is <code>lambda</code>, health checks are disabled by default but can be enabled. If the target type is <code>instance</code>, <code>ip</code>, or <code>alb</code>, health checks are always enabled and cannot be disabled.',
        ),
      ),
    ]),
  ),
  HealthCheckPath: v.optional(
    v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>',
        ),
      ),
    ]),
  ),
  HealthCheckIntervalSeconds: v.optional(
    v.intersect([
      HealthCheckIntervalSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The approximate amount of time, in seconds, between health checks of an individual target. The range is 5-300. If the target group protocol is TCP, TLS, UDP, TCP_UDP, HTTP or HTTPS, the default is 30 seconds. If the target group protocol is GENEVE, the default is 10 seconds. If the target type is <code>lambda</code>, the default is 35 seconds.',
        ),
      ),
    ]),
  ),
  HealthCheckTimeoutSeconds: v.optional(
    v.intersect([
      HealthCheckTimeoutSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of time, in seconds, during which no response from a target means a failed health check. The range is 2–120 seconds. For target groups with a protocol of HTTP, the default is 6 seconds. For target groups with a protocol of TCP, TLS or HTTPS, the default is 10 seconds. For target groups with a protocol of GENEVE, the default is 5 seconds. If the target type is <code>lambda</code>, the default is 30 seconds.',
        ),
      ),
    ]),
  ),
  HealthyThresholdCount: v.optional(
    v.intersect([
      HealthCheckThresholdCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of consecutive health check successes required before considering a target healthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 5. For target groups with a protocol of GENEVE, the default is 5. If the target type is <code>lambda</code>, the default is 5.',
        ),
      ),
    ]),
  ),
  UnhealthyThresholdCount: v.optional(
    v.intersect([
      HealthCheckThresholdCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of consecutive health check failures required before considering a target unhealthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 2. For target groups with a protocol of GENEVE, the default is 2. If the target type is <code>lambda</code>, the default is 5.',
        ),
      ),
    ]),
  ),
  Matcher: v.optional(
    v.intersect([
      MatcherSchema,
      v.pipe(
        v.any(),
        v.description(
          '[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.',
        ),
      ),
    ]),
  ),
  TargetType: v.optional(
    v.intersect([
      TargetTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of target that you must specify when registering targets with this target group. You can't specify targets for a target group using more than one target type.</p> <ul> <li> <p> <code>instance</code> - Register targets by instance ID. This is the default value.</p> </li> <li> <p> <code>ip</code> - Register targets by IP address. You can specify IP addresses from the subnets of the virtual private cloud (VPC) for the target group, the RFC 1918 range (10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16), and the RFC 6598 range (100.64.0.0/10). You can't specify publicly routable IP addresses.</p> </li> <li> <p> <code>lambda</code> - Register a single Lambda function as a target.</p> </li> <li> <p> <code>alb</code> - Register a single Application Load Balancer as a target.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to assign to the target group.')),
    ]),
  ),
  IpAddressType: v.optional(
    v.intersect([
      TargetGroupIpAddressTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of IP address used for this target group. The possible values are <code>ipv4</code> and <code>ipv6</code>. This is an optional parameter. If not specified, the IP address type defaults to <code>ipv4</code>.',
        ),
      ),
    ]),
  ),
})

export type CreateTargetGroupInput = v.InferOutput<typeof CreateTargetGroupInputSchema>

export const DeleteListenerInputSchema = v.object({
  ListenerArn: v.intersect([
    ListenerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
  ]),
})

export type DeleteListenerInput = v.InferOutput<typeof DeleteListenerInputSchema>

export const DeleteLoadBalancerInputSchema = v.object({
  LoadBalancerArn: v.intersect([
    LoadBalancerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
  ]),
})

export type DeleteLoadBalancerInput = v.InferOutput<typeof DeleteLoadBalancerInputSchema>

export const DeleteRuleInputSchema = v.object({
  RuleArn: v.intersect([
    RuleArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
  ]),
})

export type DeleteRuleInput = v.InferOutput<typeof DeleteRuleInputSchema>

export const DeleteTargetGroupInputSchema = v.object({
  TargetGroupArn: v.intersect([
    TargetGroupArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target group.')),
  ]),
})

export type DeleteTargetGroupInput = v.InferOutput<typeof DeleteTargetGroupInputSchema>

export const TargetDescriptionsSchema = v.array(TargetDescriptionSchema)

export type TargetDescriptions = v.InferOutput<typeof TargetDescriptionsSchema>

export const DeregisterTargetsInputSchema = v.object({
  TargetGroupArn: v.intersect([
    TargetGroupArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target group.')),
  ]),
  Targets: v.intersect([
    TargetDescriptionsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The targets. If you specified a port override when you registered a target, you must specify both the target ID and the port when you deregister it.',
      ),
    ),
  ]),
})

export type DeregisterTargetsInput = v.InferOutput<typeof DeregisterTargetsInputSchema>

export const PageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(400))

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const DescribeAccountLimitsInputSchema = v.partial(
  v.object({
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker for the next set of results. (You received this marker from a previous call.)',
        ),
      ),
    ]),
    PageSize: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return with this call.')),
    ]),
  }),
)

export type DescribeAccountLimitsInput = v.InferOutput<typeof DescribeAccountLimitsInputSchema>

export const DescribeListenerCertificatesInputSchema = v.object({
  ListenerArn: v.intersect([
    ListenerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Names (ARN) of the listener.')),
  ]),
  Marker: v.optional(
    v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker for the next set of results. (You received this marker from a previous call.)',
        ),
      ),
    ]),
  ),
  PageSize: v.optional(
    v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return with this call.')),
    ]),
  ),
})

export type DescribeListenerCertificatesInput = v.InferOutput<
  typeof DescribeListenerCertificatesInputSchema
>

export const ListenerArnsSchema = v.array(ListenerArnSchema)

export type ListenerArns = v.InferOutput<typeof ListenerArnsSchema>

export const DescribeListenersInputSchema = v.partial(
  v.object({
    LoadBalancerArn: v.intersect([
      LoadBalancerArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
    ]),
    ListenerArns: v.intersect([
      ListenerArnsSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Names (ARN) of the listeners.')),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker for the next set of results. (You received this marker from a previous call.)',
        ),
      ),
    ]),
    PageSize: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return with this call.')),
    ]),
  }),
)

export type DescribeListenersInput = v.InferOutput<typeof DescribeListenersInputSchema>

export const DescribeLoadBalancerAttributesInputSchema = v.object({
  LoadBalancerArn: v.intersect([
    LoadBalancerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
  ]),
})

export type DescribeLoadBalancerAttributesInput = v.InferOutput<
  typeof DescribeLoadBalancerAttributesInputSchema
>

export const LoadBalancerNamesSchema = v.array(LoadBalancerNameSchema)

export type LoadBalancerNames = v.InferOutput<typeof LoadBalancerNamesSchema>

export const DescribeLoadBalancersInputSchema = v.partial(
  v.object({
    LoadBalancerArns: v.intersect([
      LoadBalancerArnsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Names (ARN) of the load balancers. You can specify up to 20 load balancers in a single call.',
        ),
      ),
    ]),
    Names: v.intersect([
      LoadBalancerNamesSchema,
      v.pipe(v.any(), v.description('The names of the load balancers.')),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker for the next set of results. (You received this marker from a previous call.)',
        ),
      ),
    ]),
    PageSize: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return with this call.')),
    ]),
  }),
)

export type DescribeLoadBalancersInput = v.InferOutput<typeof DescribeLoadBalancersInputSchema>

export const RuleArnsSchema = v.array(RuleArnSchema)

export type RuleArns = v.InferOutput<typeof RuleArnsSchema>

export const DescribeRulesInputSchema = v.partial(
  v.object({
    ListenerArn: v.intersect([
      ListenerArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
    ]),
    RuleArns: v.intersect([
      RuleArnsSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Names (ARN) of the rules.')),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker for the next set of results. (You received this marker from a previous call.)',
        ),
      ),
    ]),
    PageSize: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return with this call.')),
    ]),
  }),
)

export type DescribeRulesInput = v.InferOutput<typeof DescribeRulesInputSchema>

export const SslPolicyNamesSchema = v.array(SslPolicyNameSchema)

export type SslPolicyNames = v.InferOutput<typeof SslPolicyNamesSchema>

export const DescribeSSLPoliciesInputSchema = v.partial(
  v.object({
    Names: v.intersect([
      SslPolicyNamesSchema,
      v.pipe(v.any(), v.description('The names of the policies.')),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker for the next set of results. (You received this marker from a previous call.)',
        ),
      ),
    ]),
    PageSize: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return with this call.')),
    ]),
    LoadBalancerType: v.intersect([
      LoadBalancerTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The type of load balancer. The default lists the SSL policies for all load balancers.',
        ),
      ),
    ]),
  }),
)

export type DescribeSSLPoliciesInput = v.InferOutput<typeof DescribeSSLPoliciesInputSchema>

export const DescribeTagsInputSchema = v.object({
  ResourceArns: v.intersect([
    ResourceArnsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Names (ARN) of the resources. You can specify up to 20 resources in a single call.',
      ),
    ),
  ]),
})

export type DescribeTagsInput = v.InferOutput<typeof DescribeTagsInputSchema>

export const DescribeTargetGroupAttributesInputSchema = v.object({
  TargetGroupArn: v.intersect([
    TargetGroupArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target group.')),
  ]),
})

export type DescribeTargetGroupAttributesInput = v.InferOutput<
  typeof DescribeTargetGroupAttributesInputSchema
>

export const TargetGroupArnsSchema = v.array(TargetGroupArnSchema)

export type TargetGroupArns = v.InferOutput<typeof TargetGroupArnsSchema>

export const TargetGroupNamesSchema = v.array(TargetGroupNameSchema)

export type TargetGroupNames = v.InferOutput<typeof TargetGroupNamesSchema>

export const DescribeTargetGroupsInputSchema = v.partial(
  v.object({
    LoadBalancerArn: v.intersect([
      LoadBalancerArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
    ]),
    TargetGroupArns: v.intersect([
      TargetGroupArnsSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Names (ARN) of the target groups.')),
    ]),
    Names: v.intersect([
      TargetGroupNamesSchema,
      v.pipe(v.any(), v.description('The names of the target groups.')),
    ]),
    Marker: v.intersect([
      MarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker for the next set of results. (You received this marker from a previous call.)',
        ),
      ),
    ]),
    PageSize: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return with this call.')),
    ]),
  }),
)

export type DescribeTargetGroupsInput = v.InferOutput<typeof DescribeTargetGroupsInputSchema>

export const DescribeTargetHealthInputSchema = v.object({
  TargetGroupArn: v.intersect([
    TargetGroupArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target group.')),
  ]),
  Targets: v.optional(
    v.intersect([TargetDescriptionsSchema, v.pipe(v.any(), v.description('The targets.'))]),
  ),
})

export type DescribeTargetHealthInput = v.InferOutput<typeof DescribeTargetHealthInputSchema>

export const ModifyListenerInputSchema = v.object({
  ListenerArn: v.intersect([
    ListenerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
  ]),
  Port: v.optional(
    v.intersect([
      PortSchema,
      v.pipe(
        v.any(),
        v.description(
          'The port for connections from clients to the load balancer. You cannot specify a port for a Gateway Load Balancer.',
        ),
      ),
    ]),
  ),
  Protocol: v.optional(
    v.intersect([
      ProtocolEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol for connections from clients to the load balancer. Application Load Balancers support the HTTP and HTTPS protocols. Network Load Balancers support the TCP, TLS, UDP, and TCP_UDP protocols. You can’t change the protocol to UDP or TCP_UDP if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.',
        ),
      ),
    ]),
  ),
  SslPolicy: v.optional(
    v.intersect([
      SslPolicyNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  Certificates: v.optional(
    v.intersect([
      CertificateListSchema,
      v.pipe(
        v.any(),
        v.description(
          '[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
        ),
      ),
    ]),
  ),
  DefaultActions: v.optional(
    v.intersect([
      ActionsSchema,
      v.pipe(v.any(), v.description('The actions for the default rule.')),
    ]),
  ),
  AlpnPolicy: v.optional(
    v.intersect([
      AlpnPolicyNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type ModifyListenerInput = v.InferOutput<typeof ModifyListenerInputSchema>

export const ModifyLoadBalancerAttributesInputSchema = v.object({
  LoadBalancerArn: v.intersect([
    LoadBalancerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
  ]),
  Attributes: v.intersect([
    LoadBalancerAttributesSchema,
    v.pipe(v.any(), v.description('The load balancer attributes.')),
  ]),
})

export type ModifyLoadBalancerAttributesInput = v.InferOutput<
  typeof ModifyLoadBalancerAttributesInputSchema
>

export const ModifyRuleInputSchema = v.object({
  RuleArn: v.intersect([
    RuleArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
  ]),
  Conditions: v.optional(
    v.intersect([RuleConditionListSchema, v.pipe(v.any(), v.description('The conditions.'))]),
  ),
  Actions: v.optional(v.intersect([ActionsSchema, v.pipe(v.any(), v.description('The actions.'))])),
})

export type ModifyRuleInput = v.InferOutput<typeof ModifyRuleInputSchema>

export const ModifyTargetGroupAttributesInputSchema = v.object({
  TargetGroupArn: v.intersect([
    TargetGroupArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target group.')),
  ]),
  Attributes: v.intersect([
    TargetGroupAttributesSchema,
    v.pipe(v.any(), v.description('The attributes.')),
  ]),
})

export type ModifyTargetGroupAttributesInput = v.InferOutput<
  typeof ModifyTargetGroupAttributesInputSchema
>

export const ModifyTargetGroupInputSchema = v.object({
  TargetGroupArn: v.intersect([
    TargetGroupArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target group.')),
  ]),
  HealthCheckProtocol: v.optional(
    v.intersect([
      ProtocolEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. It is supported for health checks only if the protocol of the target group is TCP, TLS, UDP, or TCP_UDP. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
        ),
      ),
    ]),
  ),
  HealthCheckPort: v.optional(
    v.intersect([
      HealthCheckPortSchema,
      v.pipe(
        v.any(),
        v.description('The port the load balancer uses when performing health checks on targets.'),
      ),
    ]),
  ),
  HealthCheckPath: v.optional(
    v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>',
        ),
      ),
    ]),
  ),
  HealthCheckEnabled: v.optional(
    v.intersect([
      HealthCheckEnabledSchema,
      v.pipe(v.any(), v.description('Indicates whether health checks are enabled.')),
    ]),
  ),
  HealthCheckIntervalSeconds: v.optional(
    v.intersect([
      HealthCheckIntervalSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The approximate amount of time, in seconds, between health checks of an individual target.',
        ),
      ),
    ]),
  ),
  HealthCheckTimeoutSeconds: v.optional(
    v.intersect([
      HealthCheckTimeoutSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          '[HTTP/HTTPS health checks] The amount of time, in seconds, during which no response means a failed health check.',
        ),
      ),
    ]),
  ),
  HealthyThresholdCount: v.optional(
    v.intersect([
      HealthCheckThresholdCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of consecutive health checks successes required before considering an unhealthy target healthy.',
        ),
      ),
    ]),
  ),
  UnhealthyThresholdCount: v.optional(
    v.intersect([
      HealthCheckThresholdCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of consecutive health check failures required before considering the target unhealthy.',
        ),
      ),
    ]),
  ),
  Matcher: v.optional(
    v.intersect([
      MatcherSchema,
      v.pipe(
        v.any(),
        v.description(
          '[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.',
        ),
      ),
    ]),
  ),
})

export type ModifyTargetGroupInput = v.InferOutput<typeof ModifyTargetGroupInputSchema>

export const RegisterTargetsInputSchema = v.object({
  TargetGroupArn: v.intersect([
    TargetGroupArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the target group.')),
  ]),
  Targets: v.intersect([TargetDescriptionsSchema, v.pipe(v.any(), v.description('The targets.'))]),
})

export type RegisterTargetsInput = v.InferOutput<typeof RegisterTargetsInputSchema>

export const RemoveListenerCertificatesInputSchema = v.object({
  ListenerArn: v.intersect([
    ListenerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
  ]),
  Certificates: v.intersect([
    CertificateListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The certificate to remove. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
      ),
    ),
  ]),
})

export type RemoveListenerCertificatesInput = v.InferOutput<
  typeof RemoveListenerCertificatesInputSchema
>

export const TagKeysSchema = v.array(TagKeySchema)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const RemoveTagsInputSchema = v.object({
  ResourceArns: v.intersect([
    ResourceArnsSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
  TagKeys: v.intersect([
    TagKeysSchema,
    v.pipe(v.any(), v.description('The tag keys for the tags to remove.')),
  ]),
})

export type RemoveTagsInput = v.InferOutput<typeof RemoveTagsInputSchema>

export const RulePriorityListSchema = v.array(RulePriorityPairSchema)

export type RulePriorityList = v.InferOutput<typeof RulePriorityListSchema>

export const SetIpAddressTypeInputSchema = v.object({
  LoadBalancerArn: v.intersect([
    LoadBalancerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
  ]),
  IpAddressType: v.intersect([
    IpAddressTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IP address type. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener.',
      ),
    ),
  ]),
})

export type SetIpAddressTypeInput = v.InferOutput<typeof SetIpAddressTypeInputSchema>

export const SetRulePrioritiesInputSchema = v.object({
  RulePriorities: v.intersect([
    RulePriorityListSchema,
    v.pipe(v.any(), v.description('The rule priorities.')),
  ]),
})

export type SetRulePrioritiesInput = v.InferOutput<typeof SetRulePrioritiesInputSchema>

export const SetSecurityGroupsInputSchema = v.object({
  LoadBalancerArn: v.intersect([
    LoadBalancerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
  ]),
  SecurityGroups: v.intersect([
    SecurityGroupsSchema,
    v.pipe(v.any(), v.description('The IDs of the security groups.')),
  ]),
})

export type SetSecurityGroupsInput = v.InferOutput<typeof SetSecurityGroupsInputSchema>

export const SetSubnetsInputSchema = v.object({
  LoadBalancerArn: v.intersect([
    LoadBalancerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
  ]),
  Subnets: v.optional(
    v.intersect([
      SubnetsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p>',
        ),
      ),
    ]),
  ),
  SubnetMappings: v.optional(
    v.intersect([
      SubnetMappingsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p>',
        ),
      ),
    ]),
  ),
  IpAddressType: v.optional(
    v.intersect([
      IpAddressTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '[Network Load Balancers] The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener. .',
        ),
      ),
    ]),
  ),
})

export type SetSubnetsInput = v.InferOutput<typeof SetSubnetsInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAddListenerCertificatesHandler = defineHandler({
  query: v.object({
    ListenerArn: v.string(),
    Certificates: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.partial(
            v.object({
              CertificateArn: v.intersect([
                CertificateArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Resource Name (ARN) of the certificate.'),
                ),
              ]),
              IsDefault: v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information about an SSL server certificate.'),
        ),
      ),
    ),
    Action: v.literal('AddListenerCertificates'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAddListenerCertificatesHandler = defineHandler({
  query: v.object({
    Action: v.literal('AddListenerCertificates'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionAddTagsHandler = defineHandler({
  query: v.object({
    ResourceArns: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(ResourceArnSchema),
    ),
    Tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagSchema),
      v.minLength(1),
    ),
    Action: v.literal('AddTags'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionAddTagsHandler = defineHandler({
  query: v.object({ Action: v.literal('AddTags'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateListenerHandler = defineHandler({
  query: v.object({
    LoadBalancerArn: v.string(),
    Protocol: v.optional(v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'])),
    Port: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(65535),
      ),
    ),
    SslPolicy: v.optional(v.string()),
    Certificates: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                CertificateArn: v.intersect([
                  CertificateArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The Amazon Resource Name (ARN) of the certificate.'),
                  ),
                ]),
                IsDefault: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about an SSL server certificate.'),
          ),
        ),
      ),
    ),
    DefaultActions: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            Type: v.intersect([
              ActionTypeEnumSchema,
              v.pipe(v.any(), v.description('The type of action.')),
            ]),
            TargetGroupArn: v.optional(
              v.intersect([
                TargetGroupArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
                  ),
                ),
              ]),
            ),
            AuthenticateOidcConfig: v.optional(
              v.intersect([
                v.pipe(
                  v.object({
                    Issuer: v.intersect([
                      AuthenticateOidcActionIssuerSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                        ),
                      ),
                    ]),
                    AuthorizationEndpoint: v.intersect([
                      AuthenticateOidcActionAuthorizationEndpointSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                        ),
                      ),
                    ]),
                    TokenEndpoint: v.intersect([
                      AuthenticateOidcActionTokenEndpointSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                        ),
                      ),
                    ]),
                    UserInfoEndpoint: v.intersect([
                      AuthenticateOidcActionUserInfoEndpointSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                        ),
                      ),
                    ]),
                    ClientId: v.intersect([
                      AuthenticateOidcActionClientIdSchema,
                      v.pipe(v.any(), v.description('The OAuth 2.0 client identifier.')),
                    ]),
                    ClientSecret: v.optional(
                      v.intersect([
                        AuthenticateOidcActionClientSecretSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                          ),
                        ),
                      ]),
                    ),
                    SessionCookieName: v.optional(
                      v.intersect([
                        AuthenticateOidcActionSessionCookieNameSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                          ),
                        ),
                      ]),
                    ),
                    Scope: v.optional(
                      v.intersect([
                        AuthenticateOidcActionScopeSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                          ),
                        ),
                      ]),
                    ),
                    SessionTimeout: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                          ),
                        ),
                      ]),
                    ),
                    AuthenticationRequestExtraParams: v.optional(
                      v.intersect([
                        AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                          ),
                        ),
                      ]),
                    ),
                    OnUnauthenticatedRequest: v.optional(
                      v.intersect([
                        AuthenticateOidcActionConditionalBehaviorEnumSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                          ),
                        ),
                      ]),
                    ),
                    UseExistingClientSecret: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                          ),
                        ),
                      ]),
                    ),
                  }),
                  v.description(
                    'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
                  ),
                ),
              ]),
            ),
            AuthenticateCognitoConfig: v.optional(
              v.intersect([
                v.pipe(
                  v.object({
                    UserPoolArn: v.intersect([
                      AuthenticateCognitoActionUserPoolArnSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                        ),
                      ),
                    ]),
                    UserPoolClientId: v.intersect([
                      AuthenticateCognitoActionUserPoolClientIdSchema,
                      v.pipe(
                        v.any(),
                        v.description('The ID of the Amazon Cognito user pool client.'),
                      ),
                    ]),
                    UserPoolDomain: v.intersect([
                      AuthenticateCognitoActionUserPoolDomainSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                        ),
                      ),
                    ]),
                    SessionCookieName: v.optional(
                      v.intersect([
                        AuthenticateCognitoActionSessionCookieNameSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                          ),
                        ),
                      ]),
                    ),
                    Scope: v.optional(
                      v.intersect([
                        AuthenticateCognitoActionScopeSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                          ),
                        ),
                      ]),
                    ),
                    SessionTimeout: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                          ),
                        ),
                      ]),
                    ),
                    AuthenticationRequestExtraParams: v.optional(
                      v.intersect([
                        AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                          ),
                        ),
                      ]),
                    ),
                    OnUnauthenticatedRequest: v.optional(
                      v.intersect([
                        AuthenticateCognitoActionConditionalBehaviorEnumSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                          ),
                        ),
                      ]),
                    ),
                  }),
                  v.description(
                    'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
                  ),
                ),
              ]),
            ),
            Order: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(50000),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
                  ),
                ),
              ]),
            ),
            RedirectConfig: v.optional(
              v.intersect([
                RedirectActionConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
                  ),
                ),
              ]),
            ),
            FixedResponseConfig: v.optional(
              v.intersect([
                FixedResponseActionConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
                  ),
                ),
              ]),
            ),
            ForwardConfig: v.optional(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      TargetGroups: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  TargetGroupArn: v.intersect([
                                    TargetGroupArnSchema,
                                    v.pipe(
                                      v.any(),
                                      v.description(
                                        'The Amazon Resource Name (ARN) of the target group.',
                                      ),
                                    ),
                                  ]),
                                  Weight: v.intersect([
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                    v.pipe(
                                      v.any(),
                                      v.description('The weight. The range is 0 to 999.'),
                                    ),
                                  ]),
                                }),
                              ),
                              v.description(
                                'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                              ),
                            ),
                          ),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'The target groups. For Network Load Balancers, you can specify a single target group.',
                          ),
                        ),
                      ]),
                      TargetGroupStickinessConfig: v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              Enabled: v.intersect([
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'Indicates whether target group stickiness is enabled.',
                                  ),
                                ),
                              ]),
                              DurationSeconds: v.intersect([
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                                  ),
                                ),
                              ]),
                            }),
                          ),
                          v.description(
                            'Information about the target group stickiness for a rule.',
                          ),
                        ),
                        v.pipe(v.any(), v.description('The target group stickiness for the rule.')),
                      ]),
                    }),
                  ),
                  v.description('Information about a forward action.'),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
          ),
        ),
      ),
    ),
    AlpnPolicy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlpnPolicyValueSchema),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.minLength(1),
      ),
    ),
    Action: v.literal('CreateListener'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateListenerHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateListener'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateLoadBalancerHandler = defineHandler({
  query: v.object({
    Name: v.string(),
    Subnets: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SubnetIdSchema),
      ),
    ),
    SubnetMappings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SubnetMappingSchema),
      ),
    ),
    SecurityGroups: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SecurityGroupIdSchema),
      ),
    ),
    Scheme: v.optional(v.picklist(['internet-facing', 'internal'])),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.minLength(1),
      ),
    ),
    Type: v.optional(v.picklist(['application', 'network', 'gateway'])),
    IpAddressType: v.optional(v.picklist(['ipv4', 'dualstack'])),
    CustomerOwnedIpv4Pool: v.optional(
      v.pipe(v.string(), v.regex(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/), v.maxCodePoints(256)),
    ),
    Action: v.literal('CreateLoadBalancer'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateLoadBalancerHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateLoadBalancer'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateRuleHandler = defineHandler({
  query: v.object({
    ListenerArn: v.string(),
    Conditions: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.partial(
            v.object({
              Field: v.intersect([
                ConditionFieldNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The field in the HTTP request. The following are the possible values:</p> <ul> <li> <p> <code>http-header</code> </p> </li> <li> <p> <code>http-request-method</code> </p> </li> <li> <p> <code>host-header</code> </p> </li> <li> <p> <code>path-pattern</code> </p> </li> <li> <p> <code>query-string</code> </p> </li> <li> <p> <code>source-ip</code> </p> </li> </ul>',
                  ),
                ),
              ]),
              Values: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(StringValueSchema),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The condition value. Specify only when <code>Field</code> is <code>host-header</code> or <code>path-pattern</code>. Alternatively, to specify multiple host names or multiple path patterns, use <code>HostHeaderConfig</code> or <code>PathPatternConfig</code>.</p> <p>If <code>Field</code> is <code>host-header</code> and you are not using <code>HostHeaderConfig</code>, you can specify a single host name (for example, my.example.com) in <code>Values</code>. A host name is case insensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>- .</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul> <p>If <code>Field</code> is <code>path-pattern</code> and you are not using <code>PathPatternConfig</code>, you can specify a single path pattern (for example, /img/*) in <code>Values</code>. A path pattern is case-sensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>_ - . $ / ~ " \' @ : +</p> </li> <li> <p>&amp; (using &amp;amp;)</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul>',
                  ),
                ),
              ]),
              HostHeaderConfig: v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      Values: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(StringValueSchema),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
                          ),
                        ),
                      ]),
                    }),
                  ),
                  v.description('Information about a host header condition.'),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Information for a host header condition. Specify only when <code>Field</code> is <code>host-header</code>.',
                  ),
                ),
              ]),
              PathPatternConfig: v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      Values: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(StringValueSchema),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
                          ),
                        ),
                      ]),
                    }),
                  ),
                  v.description('Information about a path pattern condition.'),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Information for a path pattern condition. Specify only when <code>Field</code> is <code>path-pattern</code>.',
                  ),
                ),
              ]),
              HttpHeaderConfig: v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      HttpHeaderName: v.intersect([
                        HttpHeaderConditionNameSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            "<p>The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.</p> <p>You can't use an HTTP header condition to specify the host header. Use <a>HostHeaderConditionConfig</a> to specify a host header condition.</p>",
                          ),
                        ),
                      ]),
                      Values: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(StringValueSchema),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The strings to compare against the value of the HTTP header. The maximum size of each string is 128 characters. The comparison strings are case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If the same header appears multiple times in the request, we search them in order until a match is found.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the value of the HTTP header. To require that all of the strings are a match, create one condition per string.</p>',
                          ),
                        ),
                      ]),
                    }),
                  ),
                  v.description(
                    '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Information for an HTTP header condition. Specify only when <code>Field</code> is <code>http-header</code>.',
                  ),
                ),
              ]),
              QueryStringConfig: v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      Values: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(QueryStringKeyValuePairSchema),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
                          ),
                        ),
                      ]),
                    }),
                  ),
                  v.description(
                    "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Information for a query string condition. Specify only when <code>Field</code> is <code>query-string</code>.',
                  ),
                ),
              ]),
              HttpRequestMethodConfig: v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      Values: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(StringValueSchema),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
                          ),
                        ),
                      ]),
                    }),
                  ),
                  v.description(
                    '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Information for an HTTP method condition. Specify only when <code>Field</code> is <code>http-request-method</code>.',
                  ),
                ),
              ]),
              SourceIpConfig: v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      Values: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(StringValueSchema),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
                          ),
                        ),
                      ]),
                    }),
                  ),
                  v.description(
                    '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Information for a source IP condition. Specify only when <code>Field</code> is <code>source-ip</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
          ),
        ),
      ),
    ),
    Priority: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(50000),
    ),
    Actions: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            Type: v.intersect([
              ActionTypeEnumSchema,
              v.pipe(v.any(), v.description('The type of action.')),
            ]),
            TargetGroupArn: v.optional(
              v.intersect([
                TargetGroupArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
                  ),
                ),
              ]),
            ),
            AuthenticateOidcConfig: v.optional(
              v.intersect([
                v.pipe(
                  v.object({
                    Issuer: v.intersect([
                      AuthenticateOidcActionIssuerSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                        ),
                      ),
                    ]),
                    AuthorizationEndpoint: v.intersect([
                      AuthenticateOidcActionAuthorizationEndpointSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                        ),
                      ),
                    ]),
                    TokenEndpoint: v.intersect([
                      AuthenticateOidcActionTokenEndpointSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                        ),
                      ),
                    ]),
                    UserInfoEndpoint: v.intersect([
                      AuthenticateOidcActionUserInfoEndpointSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                        ),
                      ),
                    ]),
                    ClientId: v.intersect([
                      AuthenticateOidcActionClientIdSchema,
                      v.pipe(v.any(), v.description('The OAuth 2.0 client identifier.')),
                    ]),
                    ClientSecret: v.optional(
                      v.intersect([
                        AuthenticateOidcActionClientSecretSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                          ),
                        ),
                      ]),
                    ),
                    SessionCookieName: v.optional(
                      v.intersect([
                        AuthenticateOidcActionSessionCookieNameSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                          ),
                        ),
                      ]),
                    ),
                    Scope: v.optional(
                      v.intersect([
                        AuthenticateOidcActionScopeSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                          ),
                        ),
                      ]),
                    ),
                    SessionTimeout: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                          ),
                        ),
                      ]),
                    ),
                    AuthenticationRequestExtraParams: v.optional(
                      v.intersect([
                        AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                          ),
                        ),
                      ]),
                    ),
                    OnUnauthenticatedRequest: v.optional(
                      v.intersect([
                        AuthenticateOidcActionConditionalBehaviorEnumSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                          ),
                        ),
                      ]),
                    ),
                    UseExistingClientSecret: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                          ),
                        ),
                      ]),
                    ),
                  }),
                  v.description(
                    'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
                  ),
                ),
              ]),
            ),
            AuthenticateCognitoConfig: v.optional(
              v.intersect([
                v.pipe(
                  v.object({
                    UserPoolArn: v.intersect([
                      AuthenticateCognitoActionUserPoolArnSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                        ),
                      ),
                    ]),
                    UserPoolClientId: v.intersect([
                      AuthenticateCognitoActionUserPoolClientIdSchema,
                      v.pipe(
                        v.any(),
                        v.description('The ID of the Amazon Cognito user pool client.'),
                      ),
                    ]),
                    UserPoolDomain: v.intersect([
                      AuthenticateCognitoActionUserPoolDomainSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                        ),
                      ),
                    ]),
                    SessionCookieName: v.optional(
                      v.intersect([
                        AuthenticateCognitoActionSessionCookieNameSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                          ),
                        ),
                      ]),
                    ),
                    Scope: v.optional(
                      v.intersect([
                        AuthenticateCognitoActionScopeSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                          ),
                        ),
                      ]),
                    ),
                    SessionTimeout: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                          ),
                        ),
                      ]),
                    ),
                    AuthenticationRequestExtraParams: v.optional(
                      v.intersect([
                        AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                          ),
                        ),
                      ]),
                    ),
                    OnUnauthenticatedRequest: v.optional(
                      v.intersect([
                        AuthenticateCognitoActionConditionalBehaviorEnumSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                          ),
                        ),
                      ]),
                    ),
                  }),
                  v.description(
                    'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
                  ),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
                  ),
                ),
              ]),
            ),
            Order: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(50000),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
                  ),
                ),
              ]),
            ),
            RedirectConfig: v.optional(
              v.intersect([
                RedirectActionConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
                  ),
                ),
              ]),
            ),
            FixedResponseConfig: v.optional(
              v.intersect([
                FixedResponseActionConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
                  ),
                ),
              ]),
            ),
            ForwardConfig: v.optional(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      TargetGroups: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  TargetGroupArn: v.intersect([
                                    TargetGroupArnSchema,
                                    v.pipe(
                                      v.any(),
                                      v.description(
                                        'The Amazon Resource Name (ARN) of the target group.',
                                      ),
                                    ),
                                  ]),
                                  Weight: v.intersect([
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                    v.pipe(
                                      v.any(),
                                      v.description('The weight. The range is 0 to 999.'),
                                    ),
                                  ]),
                                }),
                              ),
                              v.description(
                                'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                              ),
                            ),
                          ),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'The target groups. For Network Load Balancers, you can specify a single target group.',
                          ),
                        ),
                      ]),
                      TargetGroupStickinessConfig: v.intersect([
                        v.pipe(
                          v.partial(
                            v.object({
                              Enabled: v.intersect([
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'Indicates whether target group stickiness is enabled.',
                                  ),
                                ),
                              ]),
                              DurationSeconds: v.intersect([
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                                  ),
                                ),
                              ]),
                            }),
                          ),
                          v.description(
                            'Information about the target group stickiness for a rule.',
                          ),
                        ),
                        v.pipe(v.any(), v.description('The target group stickiness for the rule.')),
                      ]),
                    }),
                  ),
                  v.description('Information about a forward action.'),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
                  ),
                ),
              ]),
            ),
          }),
          v.description(
            '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
          ),
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.minLength(1),
      ),
    ),
    Action: v.literal('CreateRule'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateRuleHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateRule'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionCreateTargetGroupHandler = defineHandler({
  query: v.object({
    Name: v.string(),
    Protocol: v.optional(v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'])),
    ProtocolVersion: v.optional(v.string()),
    Port: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(65535),
      ),
    ),
    VpcId: v.optional(v.string()),
    HealthCheckProtocol: v.optional(
      v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
    ),
    HealthCheckPort: v.optional(v.string()),
    HealthCheckEnabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    HealthCheckPath: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    HealthCheckIntervalSeconds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 5, maximum: 300 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(5),
        v.maxValue(300),
      ),
    ),
    HealthCheckTimeoutSeconds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2, maximum: 120 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2),
        v.maxValue(120),
      ),
    ),
    HealthyThresholdCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2, maximum: 10 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2),
        v.maxValue(10),
      ),
    ),
    UnhealthyThresholdCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2, maximum: 10 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2),
        v.maxValue(10),
      ),
    ),
    Matcher: v.optional(
      v.pipe(
        v.partial(
          v.object({
            HttpCode: v.intersect([
              HttpCodeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
                ),
              ),
            ]),
            GrpcCode: v.intersect([
              GrpcCodeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
        ),
      ),
    ),
    TargetType: v.optional(v.picklist(['instance', 'ip', 'lambda', 'alb'])),
    Tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagSchema),
        v.minLength(1),
      ),
    ),
    IpAddressType: v.optional(v.picklist(['ipv4', 'ipv6'])),
    Action: v.literal('CreateTargetGroup'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionCreateTargetGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('CreateTargetGroup'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteListenerHandler = defineHandler({
  query: v.object({
    ListenerArn: v.string(),
    Action: v.literal('DeleteListener'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteListenerHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteListener'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteLoadBalancerHandler = defineHandler({
  query: v.object({
    LoadBalancerArn: v.string(),
    Action: v.literal('DeleteLoadBalancer'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteLoadBalancerHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteLoadBalancer'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteRuleHandler = defineHandler({
  query: v.object({
    RuleArn: v.string(),
    Action: v.literal('DeleteRule'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteRuleHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteRule'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeleteTargetGroupHandler = defineHandler({
  query: v.object({
    TargetGroupArn: v.string(),
    Action: v.literal('DeleteTargetGroup'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeleteTargetGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('DeleteTargetGroup'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDeregisterTargetsHandler = defineHandler({
  query: v.object({
    TargetGroupArn: v.string(),
    Targets: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            Id: v.intersect([
              TargetIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
                ),
              ),
            ]),
            Port: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(65535),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
                  ),
                ),
              ]),
            ),
            AvailabilityZone: v.optional(
              v.intersect([
                ZoneNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
                  ),
                ),
              ]),
            ),
          }),
          v.description('Information about a target.'),
        ),
      ),
    ),
    Action: v.literal('DeregisterTargets'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDeregisterTargetsHandler = defineHandler({
  query: v.object({ Action: v.literal('DeregisterTargets'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeAccountLimitsHandler = defineHandler({
  query: v.object({
    Marker: v.optional(v.string()),
    PageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(400),
      ),
    ),
    Action: v.literal('DescribeAccountLimits'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeAccountLimitsHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeAccountLimits'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeListenerCertificatesHandler = defineHandler({
  query: v.object({
    ListenerArn: v.string(),
    Marker: v.optional(v.string()),
    PageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(400),
      ),
    ),
    Action: v.literal('DescribeListenerCertificates'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeListenerCertificatesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeListenerCertificates'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeListenersHandler = defineHandler({
  query: v.object({
    LoadBalancerArn: v.optional(v.string()),
    ListenerArns: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ListenerArnSchema),
      ),
    ),
    Marker: v.optional(v.string()),
    PageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(400),
      ),
    ),
    Action: v.literal('DescribeListeners'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeListenersHandler = defineHandler({
  query: v.object({
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeListeners'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeLoadBalancerAttributesHandler = defineHandler({
  query: v.object({
    LoadBalancerArn: v.string(),
    Action: v.literal('DescribeLoadBalancerAttributes'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeLoadBalancerAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeLoadBalancerAttributes'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeLoadBalancersHandler = defineHandler({
  query: v.object({
    LoadBalancerArns: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LoadBalancerArnSchema),
      ),
    ),
    Names: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LoadBalancerNameSchema),
      ),
    ),
    Marker: v.optional(v.string()),
    PageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(400),
      ),
    ),
    Action: v.literal('DescribeLoadBalancers'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeLoadBalancersHandler = defineHandler({
  query: v.object({
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeLoadBalancers'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeRulesHandler = defineHandler({
  query: v.object({
    ListenerArn: v.optional(v.string()),
    RuleArns: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RuleArnSchema),
      ),
    ),
    Marker: v.optional(v.string()),
    PageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(400),
      ),
    ),
    Action: v.literal('DescribeRules'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeRulesHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeRules'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeSSLPoliciesHandler = defineHandler({
  query: v.object({
    Names: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SslPolicyNameSchema),
      ),
    ),
    Marker: v.optional(v.string()),
    PageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(400),
      ),
    ),
    LoadBalancerType: v.optional(v.picklist(['application', 'network', 'gateway'])),
    Action: v.literal('DescribeSSLPolicies'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeSSLPoliciesHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeSSLPolicies'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeTagsHandler = defineHandler({
  query: v.object({
    ResourceArns: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(ResourceArnSchema),
    ),
    Action: v.literal('DescribeTags'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeTagsHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeTags'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeTargetGroupAttributesHandler = defineHandler({
  query: v.object({
    TargetGroupArn: v.string(),
    Action: v.literal('DescribeTargetGroupAttributes'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeTargetGroupAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('DescribeTargetGroupAttributes'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeTargetGroupsHandler = defineHandler({
  query: v.object({
    LoadBalancerArn: v.optional(v.string()),
    TargetGroupArns: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TargetGroupArnSchema),
      ),
    ),
    Names: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TargetGroupNameSchema),
      ),
    ),
    Marker: v.optional(v.string()),
    PageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(400),
      ),
    ),
    Action: v.literal('DescribeTargetGroups'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeTargetGroupsHandler = defineHandler({
  query: v.object({
    Marker: v.optional(v.string()),
    Action: v.literal('DescribeTargetGroups'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionDescribeTargetHealthHandler = defineHandler({
  query: v.object({
    TargetGroupArn: v.string(),
    Targets: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              Id: v.intersect([
                TargetIdSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
                  ),
                ),
              ]),
              Port: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(65535),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
                    ),
                  ),
                ]),
              ),
              AvailabilityZone: v.optional(
                v.intersect([
                  ZoneNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
                    ),
                  ),
                ]),
              ),
            }),
            v.description('Information about a target.'),
          ),
        ),
      ),
    ),
    Action: v.literal('DescribeTargetHealth'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionDescribeTargetHealthHandler = defineHandler({
  query: v.object({ Action: v.literal('DescribeTargetHealth'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyListenerHandler = defineHandler({
  query: v.object({
    ListenerArn: v.string(),
    Port: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(65535),
      ),
    ),
    Protocol: v.optional(v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'])),
    SslPolicy: v.optional(v.string()),
    Certificates: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                CertificateArn: v.intersect([
                  CertificateArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The Amazon Resource Name (ARN) of the certificate.'),
                  ),
                ]),
                IsDefault: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about an SSL server certificate.'),
          ),
        ),
      ),
    ),
    DefaultActions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              Type: v.intersect([
                ActionTypeEnumSchema,
                v.pipe(v.any(), v.description('The type of action.')),
              ]),
              TargetGroupArn: v.optional(
                v.intersect([
                  TargetGroupArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
                    ),
                  ),
                ]),
              ),
              AuthenticateOidcConfig: v.optional(
                v.intersect([
                  v.pipe(
                    v.object({
                      Issuer: v.intersect([
                        AuthenticateOidcActionIssuerSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                          ),
                        ),
                      ]),
                      AuthorizationEndpoint: v.intersect([
                        AuthenticateOidcActionAuthorizationEndpointSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                          ),
                        ),
                      ]),
                      TokenEndpoint: v.intersect([
                        AuthenticateOidcActionTokenEndpointSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                          ),
                        ),
                      ]),
                      UserInfoEndpoint: v.intersect([
                        AuthenticateOidcActionUserInfoEndpointSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                          ),
                        ),
                      ]),
                      ClientId: v.intersect([
                        AuthenticateOidcActionClientIdSchema,
                        v.pipe(v.any(), v.description('The OAuth 2.0 client identifier.')),
                      ]),
                      ClientSecret: v.optional(
                        v.intersect([
                          AuthenticateOidcActionClientSecretSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                            ),
                          ),
                        ]),
                      ),
                      SessionCookieName: v.optional(
                        v.intersect([
                          AuthenticateOidcActionSessionCookieNameSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                            ),
                          ),
                        ]),
                      ),
                      Scope: v.optional(
                        v.intersect([
                          AuthenticateOidcActionScopeSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                            ),
                          ),
                        ]),
                      ),
                      SessionTimeout: v.optional(
                        v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                            ),
                          ),
                        ]),
                      ),
                      AuthenticationRequestExtraParams: v.optional(
                        v.intersect([
                          AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                            ),
                          ),
                        ]),
                      ),
                      OnUnauthenticatedRequest: v.optional(
                        v.intersect([
                          AuthenticateOidcActionConditionalBehaviorEnumSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                            ),
                          ),
                        ]),
                      ),
                      UseExistingClientSecret: v.optional(
                        v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                            ),
                          ),
                        ]),
                      ),
                    }),
                    v.description(
                      'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
                    ),
                  ),
                ]),
              ),
              AuthenticateCognitoConfig: v.optional(
                v.intersect([
                  v.pipe(
                    v.object({
                      UserPoolArn: v.intersect([
                        AuthenticateCognitoActionUserPoolArnSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                          ),
                        ),
                      ]),
                      UserPoolClientId: v.intersect([
                        AuthenticateCognitoActionUserPoolClientIdSchema,
                        v.pipe(
                          v.any(),
                          v.description('The ID of the Amazon Cognito user pool client.'),
                        ),
                      ]),
                      UserPoolDomain: v.intersect([
                        AuthenticateCognitoActionUserPoolDomainSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                          ),
                        ),
                      ]),
                      SessionCookieName: v.optional(
                        v.intersect([
                          AuthenticateCognitoActionSessionCookieNameSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                            ),
                          ),
                        ]),
                      ),
                      Scope: v.optional(
                        v.intersect([
                          AuthenticateCognitoActionScopeSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                            ),
                          ),
                        ]),
                      ),
                      SessionTimeout: v.optional(
                        v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                            ),
                          ),
                        ]),
                      ),
                      AuthenticationRequestExtraParams: v.optional(
                        v.intersect([
                          AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                            ),
                          ),
                        ]),
                      ),
                      OnUnauthenticatedRequest: v.optional(
                        v.intersect([
                          AuthenticateCognitoActionConditionalBehaviorEnumSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                            ),
                          ),
                        ]),
                      ),
                    }),
                    v.description(
                      'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
                    ),
                  ),
                ]),
              ),
              Order: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(50000),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
                    ),
                  ),
                ]),
              ),
              RedirectConfig: v.optional(
                v.intersect([
                  RedirectActionConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
                    ),
                  ),
                ]),
              ),
              FixedResponseConfig: v.optional(
                v.intersect([
                  FixedResponseActionConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
                    ),
                  ),
                ]),
              ),
              ForwardConfig: v.optional(
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        TargetGroups: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    TargetGroupArn: v.intersect([
                                      TargetGroupArnSchema,
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          'The Amazon Resource Name (ARN) of the target group.',
                                        ),
                                      ),
                                    ]),
                                    Weight: v.intersect([
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.pipe(
                                        v.any(),
                                        v.description('The weight. The range is 0 to 999.'),
                                      ),
                                    ]),
                                  }),
                                ),
                                v.description(
                                  'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                                ),
                              ),
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The target groups. For Network Load Balancers, you can specify a single target group.',
                            ),
                          ),
                        ]),
                        TargetGroupStickinessConfig: v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                Enabled: v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'Indicates whether target group stickiness is enabled.',
                                    ),
                                  ),
                                ]),
                                DurationSeconds: v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              'Information about the target group stickiness for a rule.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description('The target group stickiness for the rule.'),
                          ),
                        ]),
                      }),
                    ),
                    v.description('Information about a forward action.'),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
                    ),
                  ),
                ]),
              ),
            }),
            v.description(
              '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
            ),
          ),
        ),
      ),
    ),
    AlpnPolicy: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AlpnPolicyValueSchema),
      ),
    ),
    Action: v.literal('ModifyListener'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyListenerHandler = defineHandler({
  query: v.object({ Action: v.literal('ModifyListener'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyLoadBalancerAttributesHandler = defineHandler({
  query: v.object({
    LoadBalancerArn: v.string(),
    Attributes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(LoadBalancerAttributeSchema),
      v.maxLength(20),
    ),
    Action: v.literal('ModifyLoadBalancerAttributes'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyLoadBalancerAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('ModifyLoadBalancerAttributes'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyRuleHandler = defineHandler({
  query: v.object({
    RuleArn: v.string(),
    Conditions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                Field: v.intersect([
                  ConditionFieldNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The field in the HTTP request. The following are the possible values:</p> <ul> <li> <p> <code>http-header</code> </p> </li> <li> <p> <code>http-request-method</code> </p> </li> <li> <p> <code>host-header</code> </p> </li> <li> <p> <code>path-pattern</code> </p> </li> <li> <p> <code>query-string</code> </p> </li> <li> <p> <code>source-ip</code> </p> </li> </ul>',
                    ),
                  ),
                ]),
                Values: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(StringValueSchema),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The condition value. Specify only when <code>Field</code> is <code>host-header</code> or <code>path-pattern</code>. Alternatively, to specify multiple host names or multiple path patterns, use <code>HostHeaderConfig</code> or <code>PathPatternConfig</code>.</p> <p>If <code>Field</code> is <code>host-header</code> and you are not using <code>HostHeaderConfig</code>, you can specify a single host name (for example, my.example.com) in <code>Values</code>. A host name is case insensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>- .</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul> <p>If <code>Field</code> is <code>path-pattern</code> and you are not using <code>PathPatternConfig</code>, you can specify a single path pattern (for example, /img/*) in <code>Values</code>. A path pattern is case-sensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>_ - . $ / ~ " \' @ : +</p> </li> <li> <p>&amp; (using &amp;amp;)</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul>',
                    ),
                  ),
                ]),
                HostHeaderConfig: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        Values: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(StringValueSchema),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description('Information about a host header condition.'),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Information for a host header condition. Specify only when <code>Field</code> is <code>host-header</code>.',
                    ),
                  ),
                ]),
                PathPatternConfig: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        Values: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(StringValueSchema),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description('Information about a path pattern condition.'),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Information for a path pattern condition. Specify only when <code>Field</code> is <code>path-pattern</code>.',
                    ),
                  ),
                ]),
                HttpHeaderConfig: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        HttpHeaderName: v.intersect([
                          HttpHeaderConditionNameSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              "<p>The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.</p> <p>You can't use an HTTP header condition to specify the host header. Use <a>HostHeaderConditionConfig</a> to specify a host header condition.</p>",
                            ),
                          ),
                        ]),
                        Values: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(StringValueSchema),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The strings to compare against the value of the HTTP header. The maximum size of each string is 128 characters. The comparison strings are case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If the same header appears multiple times in the request, we search them in order until a match is found.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the value of the HTTP header. To require that all of the strings are a match, create one condition per string.</p>',
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description(
                      '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Information for an HTTP header condition. Specify only when <code>Field</code> is <code>http-header</code>.',
                    ),
                  ),
                ]),
                QueryStringConfig: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        Values: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(QueryStringKeyValuePairSchema),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description(
                      "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Information for a query string condition. Specify only when <code>Field</code> is <code>query-string</code>.',
                    ),
                  ),
                ]),
                HttpRequestMethodConfig: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        Values: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(StringValueSchema),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description(
                      '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Information for an HTTP method condition. Specify only when <code>Field</code> is <code>http-request-method</code>.',
                    ),
                  ),
                ]),
                SourceIpConfig: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        Values: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(StringValueSchema),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description(
                      '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Information for a source IP condition. Specify only when <code>Field</code> is <code>source-ip</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
            ),
          ),
        ),
      ),
    ),
    Actions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              Type: v.intersect([
                ActionTypeEnumSchema,
                v.pipe(v.any(), v.description('The type of action.')),
              ]),
              TargetGroupArn: v.optional(
                v.intersect([
                  TargetGroupArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
                    ),
                  ),
                ]),
              ),
              AuthenticateOidcConfig: v.optional(
                v.intersect([
                  v.pipe(
                    v.object({
                      Issuer: v.intersect([
                        AuthenticateOidcActionIssuerSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                          ),
                        ),
                      ]),
                      AuthorizationEndpoint: v.intersect([
                        AuthenticateOidcActionAuthorizationEndpointSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                          ),
                        ),
                      ]),
                      TokenEndpoint: v.intersect([
                        AuthenticateOidcActionTokenEndpointSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                          ),
                        ),
                      ]),
                      UserInfoEndpoint: v.intersect([
                        AuthenticateOidcActionUserInfoEndpointSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                          ),
                        ),
                      ]),
                      ClientId: v.intersect([
                        AuthenticateOidcActionClientIdSchema,
                        v.pipe(v.any(), v.description('The OAuth 2.0 client identifier.')),
                      ]),
                      ClientSecret: v.optional(
                        v.intersect([
                          AuthenticateOidcActionClientSecretSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                            ),
                          ),
                        ]),
                      ),
                      SessionCookieName: v.optional(
                        v.intersect([
                          AuthenticateOidcActionSessionCookieNameSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                            ),
                          ),
                        ]),
                      ),
                      Scope: v.optional(
                        v.intersect([
                          AuthenticateOidcActionScopeSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                            ),
                          ),
                        ]),
                      ),
                      SessionTimeout: v.optional(
                        v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                            ),
                          ),
                        ]),
                      ),
                      AuthenticationRequestExtraParams: v.optional(
                        v.intersect([
                          AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                            ),
                          ),
                        ]),
                      ),
                      OnUnauthenticatedRequest: v.optional(
                        v.intersect([
                          AuthenticateOidcActionConditionalBehaviorEnumSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                            ),
                          ),
                        ]),
                      ),
                      UseExistingClientSecret: v.optional(
                        v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                            ),
                          ),
                        ]),
                      ),
                    }),
                    v.description(
                      'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
                    ),
                  ),
                ]),
              ),
              AuthenticateCognitoConfig: v.optional(
                v.intersect([
                  v.pipe(
                    v.object({
                      UserPoolArn: v.intersect([
                        AuthenticateCognitoActionUserPoolArnSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                          ),
                        ),
                      ]),
                      UserPoolClientId: v.intersect([
                        AuthenticateCognitoActionUserPoolClientIdSchema,
                        v.pipe(
                          v.any(),
                          v.description('The ID of the Amazon Cognito user pool client.'),
                        ),
                      ]),
                      UserPoolDomain: v.intersect([
                        AuthenticateCognitoActionUserPoolDomainSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                          ),
                        ),
                      ]),
                      SessionCookieName: v.optional(
                        v.intersect([
                          AuthenticateCognitoActionSessionCookieNameSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                            ),
                          ),
                        ]),
                      ),
                      Scope: v.optional(
                        v.intersect([
                          AuthenticateCognitoActionScopeSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                            ),
                          ),
                        ]),
                      ),
                      SessionTimeout: v.optional(
                        v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                            ),
                          ),
                        ]),
                      ),
                      AuthenticationRequestExtraParams: v.optional(
                        v.intersect([
                          AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                            ),
                          ),
                        ]),
                      ),
                      OnUnauthenticatedRequest: v.optional(
                        v.intersect([
                          AuthenticateCognitoActionConditionalBehaviorEnumSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                            ),
                          ),
                        ]),
                      ),
                    }),
                    v.description(
                      'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
                    ),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
                    ),
                  ),
                ]),
              ),
              Order: v.optional(
                v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(50000),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
                    ),
                  ),
                ]),
              ),
              RedirectConfig: v.optional(
                v.intersect([
                  RedirectActionConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
                    ),
                  ),
                ]),
              ),
              FixedResponseConfig: v.optional(
                v.intersect([
                  FixedResponseActionConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
                    ),
                  ),
                ]),
              ),
              ForwardConfig: v.optional(
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        TargetGroups: v.intersect([
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    TargetGroupArn: v.intersect([
                                      TargetGroupArnSchema,
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          'The Amazon Resource Name (ARN) of the target group.',
                                        ),
                                      ),
                                    ]),
                                    Weight: v.intersect([
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.pipe(
                                        v.any(),
                                        v.description('The weight. The range is 0 to 999.'),
                                      ),
                                    ]),
                                  }),
                                ),
                                v.description(
                                  'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                                ),
                              ),
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              'The target groups. For Network Load Balancers, you can specify a single target group.',
                            ),
                          ),
                        ]),
                        TargetGroupStickinessConfig: v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                Enabled: v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'Indicates whether target group stickiness is enabled.',
                                    ),
                                  ),
                                ]),
                                DurationSeconds: v.intersect([
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  v.pipe(
                                    v.any(),
                                    v.description(
                                      'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                                    ),
                                  ),
                                ]),
                              }),
                            ),
                            v.description(
                              'Information about the target group stickiness for a rule.',
                            ),
                          ),
                          v.pipe(
                            v.any(),
                            v.description('The target group stickiness for the rule.'),
                          ),
                        ]),
                      }),
                    ),
                    v.description('Information about a forward action.'),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
                    ),
                  ),
                ]),
              ),
            }),
            v.description(
              '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
            ),
          ),
        ),
      ),
    ),
    Action: v.literal('ModifyRule'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyRuleHandler = defineHandler({
  query: v.object({ Action: v.literal('ModifyRule'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyTargetGroupHandler = defineHandler({
  query: v.object({
    TargetGroupArn: v.string(),
    HealthCheckProtocol: v.optional(
      v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
    ),
    HealthCheckPort: v.optional(v.string()),
    HealthCheckPath: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    HealthCheckEnabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    HealthCheckIntervalSeconds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 5, maximum: 300 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(5),
        v.maxValue(300),
      ),
    ),
    HealthCheckTimeoutSeconds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2, maximum: 120 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2),
        v.maxValue(120),
      ),
    ),
    HealthyThresholdCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2, maximum: 10 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2),
        v.maxValue(10),
      ),
    ),
    UnhealthyThresholdCount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2, maximum: 10 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2),
        v.maxValue(10),
      ),
    ),
    Matcher: v.optional(
      v.pipe(
        v.partial(
          v.object({
            HttpCode: v.intersect([
              HttpCodeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
                ),
              ),
            ]),
            GrpcCode: v.intersect([
              GrpcCodeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
        ),
      ),
    ),
    Action: v.literal('ModifyTargetGroup'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyTargetGroupHandler = defineHandler({
  query: v.object({ Action: v.literal('ModifyTargetGroup'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionModifyTargetGroupAttributesHandler = defineHandler({
  query: v.object({
    TargetGroupArn: v.string(),
    Attributes: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TargetGroupAttributeSchema),
    ),
    Action: v.literal('ModifyTargetGroupAttributes'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionModifyTargetGroupAttributesHandler = defineHandler({
  query: v.object({
    Action: v.literal('ModifyTargetGroupAttributes'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRegisterTargetsHandler = defineHandler({
  query: v.object({
    TargetGroupArn: v.string(),
    Targets: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.object({
            Id: v.intersect([
              TargetIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
                ),
              ),
            ]),
            Port: v.optional(
              v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(65535),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
                  ),
                ),
              ]),
            ),
            AvailabilityZone: v.optional(
              v.intersect([
                ZoneNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
                  ),
                ),
              ]),
            ),
          }),
          v.description('Information about a target.'),
        ),
      ),
    ),
    Action: v.literal('RegisterTargets'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRegisterTargetsHandler = defineHandler({
  query: v.object({ Action: v.literal('RegisterTargets'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRemoveListenerCertificatesHandler = defineHandler({
  query: v.object({
    ListenerArn: v.string(),
    Certificates: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.partial(
            v.object({
              CertificateArn: v.intersect([
                CertificateArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Resource Name (ARN) of the certificate.'),
                ),
              ]),
              IsDefault: v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information about an SSL server certificate.'),
        ),
      ),
    ),
    Action: v.literal('RemoveListenerCertificates'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRemoveListenerCertificatesHandler = defineHandler({
  query: v.object({
    Action: v.literal('RemoveListenerCertificates'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionRemoveTagsHandler = defineHandler({
  query: v.object({
    ResourceArns: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(ResourceArnSchema),
    ),
    TagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
    ),
    Action: v.literal('RemoveTags'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionRemoveTagsHandler = defineHandler({
  query: v.object({ Action: v.literal('RemoveTags'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetIpAddressTypeHandler = defineHandler({
  query: v.object({
    LoadBalancerArn: v.string(),
    IpAddressType: v.picklist(['ipv4', 'dualstack']),
    Action: v.literal('SetIpAddressType'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetIpAddressTypeHandler = defineHandler({
  query: v.object({ Action: v.literal('SetIpAddressType'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetRulePrioritiesHandler = defineHandler({
  query: v.object({
    RulePriorities: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.partial(
            v.object({
              RuleArn: v.intersect([
                RuleArnSchema,
                v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
              ]),
              Priority: v.intersect([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(50000),
                ),
                v.pipe(v.any(), v.description('The rule priority.')),
              ]),
            }),
          ),
          v.description('Information about the priorities for the rules for a listener.'),
        ),
      ),
    ),
    Action: v.literal('SetRulePriorities'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetRulePrioritiesHandler = defineHandler({
  query: v.object({ Action: v.literal('SetRulePriorities'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetSecurityGroupsHandler = defineHandler({
  query: v.object({
    LoadBalancerArn: v.string(),
    SecurityGroups: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(SecurityGroupIdSchema),
    ),
    Action: v.literal('SetSecurityGroups'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetSecurityGroupsHandler = defineHandler({
  query: v.object({ Action: v.literal('SetSecurityGroups'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getActionSetSubnetsHandler = defineHandler({
  query: v.object({
    LoadBalancerArn: v.string(),
    Subnets: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SubnetIdSchema),
      ),
    ),
    SubnetMappings: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SubnetMappingSchema),
      ),
    ),
    IpAddressType: v.optional(v.picklist(['ipv4', 'dualstack'])),
    Action: v.literal('SetSubnets'),
    Version: v.literal('2015-12-01'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postActionSetSubnetsHandler = defineHandler({
  query: v.object({ Action: v.literal('SetSubnets'), Version: v.literal('2015-12-01') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
