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

export const CertificateArnSchema = Type.String({ ref: 'CertificateArn' })

export type CertificateArn = Static<typeof CertificateArnSchema>

export const DefaultSchema = Type.Boolean({ ref: 'Default' })

export type Default = Static<typeof DefaultSchema>

export const CertificateSchema = Type.Object(
  {
    CertificateArn: Type.Optional(
      Type.Intersect([
        CertificateArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the certificate.' }),
      ]),
    ),
    IsDefault: Type.Optional(
      Type.Intersect([
        DefaultSchema,
        Type.Any({
          description:
            'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
        }),
      ]),
    ),
  },
  { ref: 'Certificate', description: 'Information about an SSL server certificate.' },
)

export type Certificate = Static<typeof CertificateSchema>

export const CertificateListSchema = Type.Array(CertificateSchema, { ref: 'CertificateList' })

export type CertificateList = Static<typeof CertificateListSchema>

export const AddListenerCertificatesOutputSchema = Type.Object(
  {
    Certificates: Type.Optional(
      Type.Intersect([
        CertificateListSchema,
        Type.Any({ description: 'Information about the certificates in the certificate list.' }),
      ]),
    ),
  },
  { ref: 'AddListenerCertificatesOutput' },
)

export type AddListenerCertificatesOutput = Static<typeof AddListenerCertificatesOutputSchema>

export const ListenerNotFoundExceptionSchema = Type.Any({ ref: 'ListenerNotFoundException' })

export type ListenerNotFoundException = Static<typeof ListenerNotFoundExceptionSchema>

export const TooManyCertificatesExceptionSchema = Type.Any({ ref: 'TooManyCertificatesException' })

export type TooManyCertificatesException = Static<typeof TooManyCertificatesExceptionSchema>

export const CertificateNotFoundExceptionSchema = Type.Any({ ref: 'CertificateNotFoundException' })

export type CertificateNotFoundException = Static<typeof CertificateNotFoundExceptionSchema>

export const AddTagsOutputSchema = Type.Object({}, { ref: 'AddTagsOutput' })

export type AddTagsOutput = Static<typeof AddTagsOutputSchema>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn' })

export type ResourceArn = Static<typeof ResourceArnSchema>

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

export const DuplicateTagKeysExceptionSchema = Type.Any({ ref: 'DuplicateTagKeysException' })

export type DuplicateTagKeysException = Static<typeof DuplicateTagKeysExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const LoadBalancerNotFoundExceptionSchema = Type.Any({
  ref: 'LoadBalancerNotFoundException',
})

export type LoadBalancerNotFoundException = Static<typeof LoadBalancerNotFoundExceptionSchema>

export const TargetGroupNotFoundExceptionSchema = Type.Any({ ref: 'TargetGroupNotFoundException' })

export type TargetGroupNotFoundException = Static<typeof TargetGroupNotFoundExceptionSchema>

export const RuleNotFoundExceptionSchema = Type.Any({ ref: 'RuleNotFoundException' })

export type RuleNotFoundException = Static<typeof RuleNotFoundExceptionSchema>

export const ListenerArnSchema = Type.String({ ref: 'ListenerArn' })

export type ListenerArn = Static<typeof ListenerArnSchema>

export const LoadBalancerArnSchema = Type.String({ ref: 'LoadBalancerArn' })

export type LoadBalancerArn = Static<typeof LoadBalancerArnSchema>

export const PortSchema = Type.Integer({ ref: 'Port', minimum: 1, maximum: 65535 })

export type Port = Static<typeof PortSchema>

export const ProtocolEnumSchema = Type.Union(
  [
    Type.Literal('HTTP'),
    Type.Literal('HTTPS'),
    Type.Literal('TCP'),
    Type.Literal('TLS'),
    Type.Literal('UDP'),
    Type.Literal('TCP_UDP'),
    Type.Literal('GENEVE'),
  ],
  { ref: 'ProtocolEnum' },
)

export type ProtocolEnum = Static<typeof ProtocolEnumSchema>

export const SslPolicyNameSchema = Type.String({ ref: 'SslPolicyName' })

export type SslPolicyName = Static<typeof SslPolicyNameSchema>

export const ActionTypeEnumSchema = Type.Union(
  [
    Type.Literal('forward'),
    Type.Literal('authenticate-oidc'),
    Type.Literal('authenticate-cognito'),
    Type.Literal('redirect'),
    Type.Literal('fixed-response'),
  ],
  { ref: 'ActionTypeEnum' },
)

export type ActionTypeEnum = Static<typeof ActionTypeEnumSchema>

export const TargetGroupArnSchema = Type.String({ ref: 'TargetGroupArn' })

export type TargetGroupArn = Static<typeof TargetGroupArnSchema>

export const AuthenticateOidcActionIssuerSchema = Type.String({
  ref: 'AuthenticateOidcActionIssuer',
})

export type AuthenticateOidcActionIssuer = Static<typeof AuthenticateOidcActionIssuerSchema>

export const AuthenticateOidcActionAuthorizationEndpointSchema = Type.String({
  ref: 'AuthenticateOidcActionAuthorizationEndpoint',
})

export type AuthenticateOidcActionAuthorizationEndpoint = Static<
  typeof AuthenticateOidcActionAuthorizationEndpointSchema
>

export const AuthenticateOidcActionTokenEndpointSchema = Type.String({
  ref: 'AuthenticateOidcActionTokenEndpoint',
})

export type AuthenticateOidcActionTokenEndpoint = Static<
  typeof AuthenticateOidcActionTokenEndpointSchema
>

export const AuthenticateOidcActionUserInfoEndpointSchema = Type.String({
  ref: 'AuthenticateOidcActionUserInfoEndpoint',
})

export type AuthenticateOidcActionUserInfoEndpoint = Static<
  typeof AuthenticateOidcActionUserInfoEndpointSchema
>

export const AuthenticateOidcActionClientIdSchema = Type.String({
  ref: 'AuthenticateOidcActionClientId',
})

export type AuthenticateOidcActionClientId = Static<typeof AuthenticateOidcActionClientIdSchema>

export const AuthenticateOidcActionClientSecretSchema = Type.String({
  ref: 'AuthenticateOidcActionClientSecret',
})

export type AuthenticateOidcActionClientSecret = Static<
  typeof AuthenticateOidcActionClientSecretSchema
>

export const AuthenticateOidcActionSessionCookieNameSchema = Type.String({
  ref: 'AuthenticateOidcActionSessionCookieName',
})

export type AuthenticateOidcActionSessionCookieName = Static<
  typeof AuthenticateOidcActionSessionCookieNameSchema
>

export const AuthenticateOidcActionScopeSchema = Type.String({ ref: 'AuthenticateOidcActionScope' })

export type AuthenticateOidcActionScope = Static<typeof AuthenticateOidcActionScopeSchema>

export const AuthenticateOidcActionSessionTimeoutSchema = Type.Integer({
  ref: 'AuthenticateOidcActionSessionTimeout',
})

export type AuthenticateOidcActionSessionTimeout = Static<
  typeof AuthenticateOidcActionSessionTimeoutSchema
>

export const AuthenticateOidcActionAuthenticationRequestParamValueSchema = Type.String({
  ref: 'AuthenticateOidcActionAuthenticationRequestParamValue',
})

export type AuthenticateOidcActionAuthenticationRequestParamValue = Static<
  typeof AuthenticateOidcActionAuthenticationRequestParamValueSchema
>

export const AuthenticateOidcActionAuthenticationRequestExtraParamsSchema = Type.Record(
  Type.String(),
  AuthenticateOidcActionAuthenticationRequestParamValueSchema,
  { ref: 'AuthenticateOidcActionAuthenticationRequestExtraParams' },
)

export type AuthenticateOidcActionAuthenticationRequestExtraParams = Static<
  typeof AuthenticateOidcActionAuthenticationRequestExtraParamsSchema
>

export const AuthenticateOidcActionConditionalBehaviorEnumSchema = Type.Union(
  [Type.Literal('deny'), Type.Literal('allow'), Type.Literal('authenticate')],
  { ref: 'AuthenticateOidcActionConditionalBehaviorEnum' },
)

export type AuthenticateOidcActionConditionalBehaviorEnum = Static<
  typeof AuthenticateOidcActionConditionalBehaviorEnumSchema
>

export const AuthenticateOidcActionUseExistingClientSecretSchema = Type.Boolean({
  ref: 'AuthenticateOidcActionUseExistingClientSecret',
})

export type AuthenticateOidcActionUseExistingClientSecret = Static<
  typeof AuthenticateOidcActionUseExistingClientSecretSchema
>

export const AuthenticateOidcActionConfigSchema = Type.Object(
  {
    Issuer: Type.Intersect([
      AuthenticateOidcActionIssuerSchema,
      Type.Any({
        description:
          'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
      }),
    ]),
    AuthorizationEndpoint: Type.Intersect([
      AuthenticateOidcActionAuthorizationEndpointSchema,
      Type.Any({
        description:
          'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
      }),
    ]),
    TokenEndpoint: Type.Intersect([
      AuthenticateOidcActionTokenEndpointSchema,
      Type.Any({
        description:
          'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
      }),
    ]),
    UserInfoEndpoint: Type.Intersect([
      AuthenticateOidcActionUserInfoEndpointSchema,
      Type.Any({
        description:
          'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
      }),
    ]),
    ClientId: Type.Intersect([
      AuthenticateOidcActionClientIdSchema,
      Type.Any({ description: 'The OAuth 2.0 client identifier.' }),
    ]),
    ClientSecret: Type.Optional(
      Type.Intersect([
        AuthenticateOidcActionClientSecretSchema,
        Type.Any({
          description:
            'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
        }),
      ]),
    ),
    SessionCookieName: Type.Optional(
      Type.Intersect([
        AuthenticateOidcActionSessionCookieNameSchema,
        Type.Any({
          description:
            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
        }),
      ]),
    ),
    Scope: Type.Optional(
      Type.Intersect([
        AuthenticateOidcActionScopeSchema,
        Type.Any({
          description:
            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
        }),
      ]),
    ),
    SessionTimeout: Type.Optional(
      Type.Intersect([
        AuthenticateOidcActionSessionTimeoutSchema,
        Type.Any({
          description:
            'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
        }),
      ]),
    ),
    AuthenticationRequestExtraParams: Type.Optional(
      Type.Intersect([
        AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
        Type.Any({
          description:
            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
        }),
      ]),
    ),
    OnUnauthenticatedRequest: Type.Optional(
      Type.Intersect([
        AuthenticateOidcActionConditionalBehaviorEnumSchema,
        Type.Any({
          description:
            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
        }),
      ]),
    ),
    UseExistingClientSecret: Type.Optional(
      Type.Intersect([
        AuthenticateOidcActionUseExistingClientSecretSchema,
        Type.Any({
          description:
            'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
        }),
      ]),
    ),
  },
  {
    ref: 'AuthenticateOidcActionConfig',
    description:
      'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
  },
)

export type AuthenticateOidcActionConfig = Static<typeof AuthenticateOidcActionConfigSchema>

export const AuthenticateCognitoActionUserPoolArnSchema = Type.String({
  ref: 'AuthenticateCognitoActionUserPoolArn',
})

export type AuthenticateCognitoActionUserPoolArn = Static<
  typeof AuthenticateCognitoActionUserPoolArnSchema
>

export const AuthenticateCognitoActionUserPoolClientIdSchema = Type.String({
  ref: 'AuthenticateCognitoActionUserPoolClientId',
})

export type AuthenticateCognitoActionUserPoolClientId = Static<
  typeof AuthenticateCognitoActionUserPoolClientIdSchema
>

export const AuthenticateCognitoActionUserPoolDomainSchema = Type.String({
  ref: 'AuthenticateCognitoActionUserPoolDomain',
})

export type AuthenticateCognitoActionUserPoolDomain = Static<
  typeof AuthenticateCognitoActionUserPoolDomainSchema
>

export const AuthenticateCognitoActionSessionCookieNameSchema = Type.String({
  ref: 'AuthenticateCognitoActionSessionCookieName',
})

export type AuthenticateCognitoActionSessionCookieName = Static<
  typeof AuthenticateCognitoActionSessionCookieNameSchema
>

export const AuthenticateCognitoActionScopeSchema = Type.String({
  ref: 'AuthenticateCognitoActionScope',
})

export type AuthenticateCognitoActionScope = Static<typeof AuthenticateCognitoActionScopeSchema>

export const AuthenticateCognitoActionSessionTimeoutSchema = Type.Integer({
  ref: 'AuthenticateCognitoActionSessionTimeout',
})

export type AuthenticateCognitoActionSessionTimeout = Static<
  typeof AuthenticateCognitoActionSessionTimeoutSchema
>

export const AuthenticateCognitoActionAuthenticationRequestParamValueSchema = Type.String({
  ref: 'AuthenticateCognitoActionAuthenticationRequestParamValue',
})

export type AuthenticateCognitoActionAuthenticationRequestParamValue = Static<
  typeof AuthenticateCognitoActionAuthenticationRequestParamValueSchema
>

export const AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema = Type.Record(
  Type.String(),
  AuthenticateCognitoActionAuthenticationRequestParamValueSchema,
  { ref: 'AuthenticateCognitoActionAuthenticationRequestExtraParams' },
)

export type AuthenticateCognitoActionAuthenticationRequestExtraParams = Static<
  typeof AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema
>

export const AuthenticateCognitoActionConditionalBehaviorEnumSchema = Type.Union(
  [Type.Literal('deny'), Type.Literal('allow'), Type.Literal('authenticate')],
  { ref: 'AuthenticateCognitoActionConditionalBehaviorEnum' },
)

export type AuthenticateCognitoActionConditionalBehaviorEnum = Static<
  typeof AuthenticateCognitoActionConditionalBehaviorEnumSchema
>

export const AuthenticateCognitoActionConfigSchema = Type.Object(
  {
    UserPoolArn: Type.Intersect([
      AuthenticateCognitoActionUserPoolArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.' }),
    ]),
    UserPoolClientId: Type.Intersect([
      AuthenticateCognitoActionUserPoolClientIdSchema,
      Type.Any({ description: 'The ID of the Amazon Cognito user pool client.' }),
    ]),
    UserPoolDomain: Type.Intersect([
      AuthenticateCognitoActionUserPoolDomainSchema,
      Type.Any({
        description:
          'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
      }),
    ]),
    SessionCookieName: Type.Optional(
      Type.Intersect([
        AuthenticateCognitoActionSessionCookieNameSchema,
        Type.Any({
          description:
            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
        }),
      ]),
    ),
    Scope: Type.Optional(
      Type.Intersect([
        AuthenticateCognitoActionScopeSchema,
        Type.Any({
          description:
            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
        }),
      ]),
    ),
    SessionTimeout: Type.Optional(
      Type.Intersect([
        AuthenticateCognitoActionSessionTimeoutSchema,
        Type.Any({
          description:
            'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
        }),
      ]),
    ),
    AuthenticationRequestExtraParams: Type.Optional(
      Type.Intersect([
        AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
        Type.Any({
          description:
            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
        }),
      ]),
    ),
    OnUnauthenticatedRequest: Type.Optional(
      Type.Intersect([
        AuthenticateCognitoActionConditionalBehaviorEnumSchema,
        Type.Any({
          description:
            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'AuthenticateCognitoActionConfig',
    description:
      'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
  },
)

export type AuthenticateCognitoActionConfig = Static<typeof AuthenticateCognitoActionConfigSchema>

export const ActionOrderSchema = Type.Integer({ ref: 'ActionOrder', minimum: 1, maximum: 50000 })

export type ActionOrder = Static<typeof ActionOrderSchema>

export const RedirectActionProtocolSchema = Type.String({
  ref: 'RedirectActionProtocol',
  pattern: '^(HTTPS?|#\\{protocol\\})$',
})

export type RedirectActionProtocol = Static<typeof RedirectActionProtocolSchema>

export const RedirectActionPortSchema = Type.String({ ref: 'RedirectActionPort' })

export type RedirectActionPort = Static<typeof RedirectActionPortSchema>

export const RedirectActionHostSchema = Type.String({
  ref: 'RedirectActionHost',
  minLength: 1,
  maxLength: 128,
})

export type RedirectActionHost = Static<typeof RedirectActionHostSchema>

export const RedirectActionPathSchema = Type.String({
  ref: 'RedirectActionPath',
  minLength: 1,
  maxLength: 128,
})

export type RedirectActionPath = Static<typeof RedirectActionPathSchema>

export const RedirectActionQuerySchema = Type.String({
  ref: 'RedirectActionQuery',
  minLength: 0,
  maxLength: 128,
})

export type RedirectActionQuery = Static<typeof RedirectActionQuerySchema>

export const RedirectActionStatusCodeEnumSchema = Type.Union(
  [Type.Literal('HTTP_301'), Type.Literal('HTTP_302')],
  { ref: 'RedirectActionStatusCodeEnum' },
)

export type RedirectActionStatusCodeEnum = Static<typeof RedirectActionStatusCodeEnumSchema>

export const RedirectActionConfigSchema = Type.Object(
  {
    Protocol: Type.Optional(
      Type.Intersect([
        RedirectActionProtocolSchema,
        Type.Any({
          description:
            'The protocol. You can specify HTTP, HTTPS, or #{protocol}. You can redirect HTTP to HTTP, HTTP to HTTPS, and HTTPS to HTTPS. You cannot redirect HTTPS to HTTP.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        RedirectActionPortSchema,
        Type.Any({ description: 'The port. You can specify a value from 1 to 65535 or #{port}.' }),
      ]),
    ),
    Host: Type.Optional(
      Type.Intersect([
        RedirectActionHostSchema,
        Type.Any({
          description:
            'The hostname. This component is not percent-encoded. The hostname can contain #{host}.',
        }),
      ]),
    ),
    Path: Type.Optional(
      Type.Intersect([
        RedirectActionPathSchema,
        Type.Any({
          description:
            'The absolute path, starting with the leading "/". This component is not percent-encoded. The path can contain #{host}, #{path}, and #{port}.',
        }),
      ]),
    ),
    Query: Type.Optional(
      Type.Intersect([
        RedirectActionQuerySchema,
        Type.Any({
          description:
            'The query parameters, URL-encoded when necessary, but not percent-encoded. Do not include the leading "?", as it is automatically added. You can specify any of the reserved keywords.',
        }),
      ]),
    ),
    StatusCode: Type.Intersect([
      RedirectActionStatusCodeEnumSchema,
      Type.Any({
        description:
          'The HTTP redirect code. The redirect is either permanent (HTTP 301) or temporary (HTTP 302).',
      }),
    ]),
  },
  {
    ref: 'RedirectActionConfig',
    description:
      '<p>Information about a redirect action.</p> <p>A URI consists of the following components: protocol://hostname:port/path?query. You must modify at least one of the following components to avoid a redirect loop: protocol, hostname, port, or path. Any components that you do not modify retain their original values.</p> <p>You can reuse URI components using the following reserved keywords:</p> <ul> <li> <p>#{protocol}</p> </li> <li> <p>#{host}</p> </li> <li> <p>#{port}</p> </li> <li> <p>#{path} (the leading "/" is removed)</p> </li> <li> <p>#{query}</p> </li> </ul> <p>For example, you can change the path to "/new/#{path}", the hostname to "example.#{host}", or the query to "#{query}&amp;value=xyz".</p>',
  },
)

export type RedirectActionConfig = Static<typeof RedirectActionConfigSchema>

export const FixedResponseActionMessageSchema = Type.String({
  ref: 'FixedResponseActionMessage',
  minLength: 0,
  maxLength: 1024,
})

export type FixedResponseActionMessage = Static<typeof FixedResponseActionMessageSchema>

export const FixedResponseActionStatusCodeSchema = Type.String({
  ref: 'FixedResponseActionStatusCode',
  pattern: '^(2|4|5)\\d\\d$',
})

export type FixedResponseActionStatusCode = Static<typeof FixedResponseActionStatusCodeSchema>

export const FixedResponseActionContentTypeSchema = Type.String({
  ref: 'FixedResponseActionContentType',
  minLength: 0,
  maxLength: 32,
})

export type FixedResponseActionContentType = Static<typeof FixedResponseActionContentTypeSchema>

export const FixedResponseActionConfigSchema = Type.Object(
  {
    MessageBody: Type.Optional(
      Type.Intersect([FixedResponseActionMessageSchema, Type.Any({ description: 'The message.' })]),
    ),
    StatusCode: Type.Intersect([
      FixedResponseActionStatusCodeSchema,
      Type.Any({ description: 'The HTTP response code (2XX, 4XX, or 5XX).' }),
    ]),
    ContentType: Type.Optional(
      Type.Intersect([
        FixedResponseActionContentTypeSchema,
        Type.Any({
          description:
            '<p>The content type.</p> <p>Valid Values: text/plain | text/css | text/html | application/javascript | application/json</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'FixedResponseActionConfig',
    description: 'Information about an action that returns a custom HTTP response.',
  },
)

export type FixedResponseActionConfig = Static<typeof FixedResponseActionConfigSchema>

export const TargetGroupWeightSchema = Type.Integer({ ref: 'TargetGroupWeight' })

export type TargetGroupWeight = Static<typeof TargetGroupWeightSchema>

export const TargetGroupTupleSchema = Type.Object(
  {
    TargetGroupArn: Type.Optional(
      Type.Intersect([
        TargetGroupArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
      ]),
    ),
    Weight: Type.Optional(
      Type.Intersect([
        TargetGroupWeightSchema,
        Type.Any({ description: 'The weight. The range is 0 to 999.' }),
      ]),
    ),
  },
  {
    ref: 'TargetGroupTuple',
    description:
      'Information about how traffic will be distributed between multiple target groups in a forward rule.',
  },
)

export type TargetGroupTuple = Static<typeof TargetGroupTupleSchema>

export const TargetGroupListSchema = Type.Array(TargetGroupTupleSchema, { ref: 'TargetGroupList' })

export type TargetGroupList = Static<typeof TargetGroupListSchema>

export const TargetGroupStickinessEnabledSchema = Type.Boolean({
  ref: 'TargetGroupStickinessEnabled',
})

export type TargetGroupStickinessEnabled = Static<typeof TargetGroupStickinessEnabledSchema>

export const TargetGroupStickinessDurationSecondsSchema = Type.Integer({
  ref: 'TargetGroupStickinessDurationSeconds',
})

export type TargetGroupStickinessDurationSeconds = Static<
  typeof TargetGroupStickinessDurationSecondsSchema
>

export const TargetGroupStickinessConfigSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        TargetGroupStickinessEnabledSchema,
        Type.Any({ description: 'Indicates whether target group stickiness is enabled.' }),
      ]),
    ),
    DurationSeconds: Type.Optional(
      Type.Intersect([
        TargetGroupStickinessDurationSecondsSchema,
        Type.Any({
          description:
            'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
        }),
      ]),
    ),
  },
  {
    ref: 'TargetGroupStickinessConfig',
    description: 'Information about the target group stickiness for a rule.',
  },
)

export type TargetGroupStickinessConfig = Static<typeof TargetGroupStickinessConfigSchema>

export const ForwardActionConfigSchema = Type.Object(
  {
    TargetGroups: Type.Optional(
      Type.Intersect([
        TargetGroupListSchema,
        Type.Any({
          description:
            'The target groups. For Network Load Balancers, you can specify a single target group.',
        }),
      ]),
    ),
    TargetGroupStickinessConfig: Type.Optional(
      Type.Intersect([
        TargetGroupStickinessConfigSchema,
        Type.Any({ description: 'The target group stickiness for the rule.' }),
      ]),
    ),
  },
  { ref: 'ForwardActionConfig', description: 'Information about a forward action.' },
)

export type ForwardActionConfig = Static<typeof ForwardActionConfigSchema>

export const ActionSchema = Type.Object(
  {
    Type: Type.Intersect([ActionTypeEnumSchema, Type.Any({ description: 'The type of action.' })]),
    TargetGroupArn: Type.Optional(
      Type.Intersect([
        TargetGroupArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
        }),
      ]),
    ),
    AuthenticateOidcConfig: Type.Optional(
      Type.Intersect([
        AuthenticateOidcActionConfigSchema,
        Type.Any({
          description:
            '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
        }),
      ]),
    ),
    AuthenticateCognitoConfig: Type.Optional(
      Type.Intersect([
        AuthenticateCognitoActionConfigSchema,
        Type.Any({
          description:
            '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
        }),
      ]),
    ),
    Order: Type.Optional(
      Type.Intersect([
        ActionOrderSchema,
        Type.Any({
          description:
            'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
        }),
      ]),
    ),
    RedirectConfig: Type.Optional(
      Type.Intersect([
        RedirectActionConfigSchema,
        Type.Any({
          description:
            '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
        }),
      ]),
    ),
    FixedResponseConfig: Type.Optional(
      Type.Intersect([
        FixedResponseActionConfigSchema,
        Type.Any({
          description:
            '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
        }),
      ]),
    ),
    ForwardConfig: Type.Optional(
      Type.Intersect([
        ForwardActionConfigSchema,
        Type.Any({
          description:
            'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Action',
    description:
      '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
  },
)

export type Action = Static<typeof ActionSchema>

export const ActionsSchema = Type.Array(ActionSchema, { ref: 'Actions' })

export type Actions = Static<typeof ActionsSchema>

export const AlpnPolicyValueSchema = Type.String({ ref: 'AlpnPolicyValue' })

export type AlpnPolicyValue = Static<typeof AlpnPolicyValueSchema>

export const AlpnPolicyNameSchema = Type.Array(AlpnPolicyValueSchema, { ref: 'AlpnPolicyName' })

export type AlpnPolicyName = Static<typeof AlpnPolicyNameSchema>

export const ListenerSchema = Type.Object(
  {
    ListenerArn: Type.Optional(
      Type.Intersect([
        ListenerArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
      ]),
    ),
    LoadBalancerArn: Type.Optional(
      Type.Intersect([
        LoadBalancerArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({ description: 'The port on which the load balancer is listening.' }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolEnumSchema,
        Type.Any({
          description: 'The protocol for connections from clients to the load balancer.',
        }),
      ]),
    ),
    Certificates: Type.Optional(
      Type.Intersect([
        CertificateListSchema,
        Type.Any({
          description: '[HTTPS or TLS listener] The default certificate for the listener.',
        }),
      ]),
    ),
    SslPolicy: Type.Optional(
      Type.Intersect([
        SslPolicyNameSchema,
        Type.Any({
          description:
            '[HTTPS or TLS listener] The security policy that defines which protocols and ciphers are supported.',
        }),
      ]),
    ),
    DefaultActions: Type.Optional(
      Type.Intersect([
        ActionsSchema,
        Type.Any({ description: 'The default actions for the listener.' }),
      ]),
    ),
    AlpnPolicy: Type.Optional(
      Type.Intersect([
        AlpnPolicyNameSchema,
        Type.Any({
          description:
            '[TLS listener] The name of the Application-Layer Protocol Negotiation (ALPN) policy.',
        }),
      ]),
    ),
  },
  { ref: 'Listener', description: 'Information about a listener.' },
)

export type Listener = Static<typeof ListenerSchema>

export const ListenersSchema = Type.Array(ListenerSchema, { ref: 'Listeners' })

export type Listeners = Static<typeof ListenersSchema>

export const CreateListenerOutputSchema = Type.Object(
  {
    Listeners: Type.Optional(
      Type.Intersect([
        ListenersSchema,
        Type.Any({ description: 'Information about the listener.' }),
      ]),
    ),
  },
  {
    ref: 'CreateListenerOutput',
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
  },
)

export type CreateListenerOutput = Static<typeof CreateListenerOutputSchema>

export const DuplicateListenerExceptionSchema = Type.Any({ ref: 'DuplicateListenerException' })

export type DuplicateListenerException = Static<typeof DuplicateListenerExceptionSchema>

export const TooManyListenersExceptionSchema = Type.Any({ ref: 'TooManyListenersException' })

export type TooManyListenersException = Static<typeof TooManyListenersExceptionSchema>

export const TargetGroupAssociationLimitExceptionSchema = Type.Any({
  ref: 'TargetGroupAssociationLimitException',
})

export type TargetGroupAssociationLimitException = Static<
  typeof TargetGroupAssociationLimitExceptionSchema
>

export const InvalidConfigurationRequestExceptionSchema = Type.Any({
  ref: 'InvalidConfigurationRequestException',
})

export type InvalidConfigurationRequestException = Static<
  typeof InvalidConfigurationRequestExceptionSchema
>

export const IncompatibleProtocolsExceptionSchema = Type.Any({
  ref: 'IncompatibleProtocolsException',
})

export type IncompatibleProtocolsException = Static<typeof IncompatibleProtocolsExceptionSchema>

export const SSLPolicyNotFoundExceptionSchema = Type.Any({ ref: 'SSLPolicyNotFoundException' })

export type SSLPolicyNotFoundException = Static<typeof SSLPolicyNotFoundExceptionSchema>

export const UnsupportedProtocolExceptionSchema = Type.Any({ ref: 'UnsupportedProtocolException' })

export type UnsupportedProtocolException = Static<typeof UnsupportedProtocolExceptionSchema>

export const TooManyRegistrationsForTargetIdExceptionSchema = Type.Any({
  ref: 'TooManyRegistrationsForTargetIdException',
})

export type TooManyRegistrationsForTargetIdException = Static<
  typeof TooManyRegistrationsForTargetIdExceptionSchema
>

export const TooManyTargetsExceptionSchema = Type.Any({ ref: 'TooManyTargetsException' })

export type TooManyTargetsException = Static<typeof TooManyTargetsExceptionSchema>

export const TooManyActionsExceptionSchema = Type.Any({ ref: 'TooManyActionsException' })

export type TooManyActionsException = Static<typeof TooManyActionsExceptionSchema>

export const InvalidLoadBalancerActionExceptionSchema = Type.Any({
  ref: 'InvalidLoadBalancerActionException',
})

export type InvalidLoadBalancerActionException = Static<
  typeof InvalidLoadBalancerActionExceptionSchema
>

export const TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema = Type.Any({
  ref: 'TooManyUniqueTargetGroupsPerLoadBalancerException',
})

export type TooManyUniqueTargetGroupsPerLoadBalancerException = Static<
  typeof TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema
>

export const ALPNPolicyNotSupportedExceptionSchema = Type.Any({
  ref: 'ALPNPolicyNotSupportedException',
})

export type ALPNPolicyNotSupportedException = Static<typeof ALPNPolicyNotSupportedExceptionSchema>

export const DNSNameSchema = Type.String({ ref: 'DNSName' })

export type DNSName = Static<typeof DNSNameSchema>

export const CanonicalHostedZoneIdSchema = Type.String({ ref: 'CanonicalHostedZoneId' })

export type CanonicalHostedZoneId = Static<typeof CanonicalHostedZoneIdSchema>

export const CreatedTimeSchema = Type.String({ ref: 'CreatedTime', format: 'date-time' })

export type CreatedTime = Static<typeof CreatedTimeSchema>

export const LoadBalancerNameSchema = Type.String({ ref: 'LoadBalancerName' })

export type LoadBalancerName = Static<typeof LoadBalancerNameSchema>

export const LoadBalancerSchemeEnumSchema = Type.Union(
  [Type.Literal('internet-facing'), Type.Literal('internal')],
  { ref: 'LoadBalancerSchemeEnum' },
)

export type LoadBalancerSchemeEnum = Static<typeof LoadBalancerSchemeEnumSchema>

export const VpcIdSchema = Type.String({ ref: 'VpcId' })

export type VpcId = Static<typeof VpcIdSchema>

export const LoadBalancerStateEnumSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('provisioning'),
    Type.Literal('active_impaired'),
    Type.Literal('failed'),
  ],
  { ref: 'LoadBalancerStateEnum' },
)

export type LoadBalancerStateEnum = Static<typeof LoadBalancerStateEnumSchema>

export const StateReasonSchema = Type.String({ ref: 'StateReason' })

export type StateReason = Static<typeof StateReasonSchema>

export const LoadBalancerStateSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        LoadBalancerStateEnumSchema,
        Type.Any({
          description:
            'The state code. The initial state of the load balancer is <code>provisioning</code>. After the load balancer is fully set up and ready to route traffic, its state is <code>active</code>. If load balancer is routing traffic but does not have the resources it needs to scale, its state is<code>active_impaired</code>. If the load balancer could not be set up, its state is <code>failed</code>.',
        }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([StateReasonSchema, Type.Any({ description: 'A description of the state.' })]),
    ),
  },
  { ref: 'LoadBalancerState', description: 'Information about the state of the load balancer.' },
)

export type LoadBalancerState = Static<typeof LoadBalancerStateSchema>

export const LoadBalancerTypeEnumSchema = Type.Union(
  [Type.Literal('application'), Type.Literal('network'), Type.Literal('gateway')],
  { ref: 'LoadBalancerTypeEnum' },
)

export type LoadBalancerTypeEnum = Static<typeof LoadBalancerTypeEnumSchema>

export const ZoneNameSchema = Type.String({ ref: 'ZoneName' })

export type ZoneName = Static<typeof ZoneNameSchema>

export const SubnetIdSchema = Type.String({ ref: 'SubnetId' })

export type SubnetId = Static<typeof SubnetIdSchema>

export const OutpostIdSchema = Type.String({ ref: 'OutpostId' })

export type OutpostId = Static<typeof OutpostIdSchema>

export const IpAddressSchema = Type.String({ ref: 'IpAddress' })

export type IpAddress = Static<typeof IpAddressSchema>

export const AllocationIdSchema = Type.String({ ref: 'AllocationId' })

export type AllocationId = Static<typeof AllocationIdSchema>

export const PrivateIPv4AddressSchema = Type.String({ ref: 'PrivateIPv4Address' })

export type PrivateIPv4Address = Static<typeof PrivateIPv4AddressSchema>

export const IPv6AddressSchema = Type.String({ ref: 'IPv6Address' })

export type IPv6Address = Static<typeof IPv6AddressSchema>

export const LoadBalancerAddressSchema = Type.Object(
  {
    IpAddress: Type.Optional(
      Type.Intersect([IpAddressSchema, Type.Any({ description: 'The static IP address.' })]),
    ),
    AllocationId: Type.Optional(
      Type.Intersect([
        AllocationIdSchema,
        Type.Any({
          description:
            '[Network Load Balancers] The allocation ID of the Elastic IP address for an internal-facing load balancer.',
        }),
      ]),
    ),
    PrivateIPv4Address: Type.Optional(
      Type.Intersect([
        PrivateIPv4AddressSchema,
        Type.Any({
          description:
            '[Network Load Balancers] The private IPv4 address for an internal load balancer.',
        }),
      ]),
    ),
    IPv6Address: Type.Optional(
      Type.Intersect([
        IPv6AddressSchema,
        Type.Any({ description: '[Network Load Balancers] The IPv6 address.' }),
      ]),
    ),
  },
  {
    ref: 'LoadBalancerAddress',
    description: 'Information about a static IP address for a load balancer.',
  },
)

export type LoadBalancerAddress = Static<typeof LoadBalancerAddressSchema>

export const LoadBalancerAddressesSchema = Type.Array(LoadBalancerAddressSchema, {
  ref: 'LoadBalancerAddresses',
})

export type LoadBalancerAddresses = Static<typeof LoadBalancerAddressesSchema>

export const AvailabilityZoneSchema = Type.Object(
  {
    ZoneName: Type.Optional(
      Type.Intersect([
        ZoneNameSchema,
        Type.Any({ description: 'The name of the Availability Zone.' }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({
          description: 'The ID of the subnet. You can specify one subnet per Availability Zone.',
        }),
      ]),
    ),
    OutpostId: Type.Optional(
      Type.Intersect([
        OutpostIdSchema,
        Type.Any({
          description: '[Application Load Balancers on Outposts] The ID of the Outpost.',
        }),
      ]),
    ),
    LoadBalancerAddresses: Type.Optional(
      Type.Intersect([
        LoadBalancerAddressesSchema,
        Type.Any({
          description:
            '[Network Load Balancers] If you need static IP addresses for your load balancer, you can specify one Elastic IP address per Availability Zone when you create an internal-facing load balancer. For internal load balancers, you can specify a private IP address from the IPv4 range of the subnet.',
        }),
      ]),
    ),
  },
  { ref: 'AvailabilityZone', description: 'Information about an Availability Zone.' },
)

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const AvailabilityZonesSchema = Type.Array(AvailabilityZoneSchema, {
  ref: 'AvailabilityZones',
})

export type AvailabilityZones = Static<typeof AvailabilityZonesSchema>

export const SecurityGroupIdSchema = Type.String({ ref: 'SecurityGroupId' })

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupsSchema = Type.Array(SecurityGroupIdSchema, { ref: 'SecurityGroups' })

export type SecurityGroups = Static<typeof SecurityGroupsSchema>

export const IpAddressTypeSchema = Type.Union([Type.Literal('ipv4'), Type.Literal('dualstack')], {
  ref: 'IpAddressType',
})

export type IpAddressType = Static<typeof IpAddressTypeSchema>

export const CustomerOwnedIpv4PoolSchema = Type.String({
  ref: 'CustomerOwnedIpv4Pool',
  pattern: '^(ipv4pool-coip-)[a-zA-Z0-9]+$',
  maxLength: 256,
})

export type CustomerOwnedIpv4Pool = Static<typeof CustomerOwnedIpv4PoolSchema>

export const LoadBalancerSchema = Type.Object(
  {
    LoadBalancerArn: Type.Optional(
      Type.Intersect([
        LoadBalancerArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
      ]),
    ),
    DNSName: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({ description: 'The public DNS name of the load balancer.' }),
      ]),
    ),
    CanonicalHostedZoneId: Type.Optional(
      Type.Intersect([
        CanonicalHostedZoneIdSchema,
        Type.Any({
          description:
            'The ID of the Amazon Route 53 hosted zone associated with the load balancer.',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimeSchema,
        Type.Any({ description: 'The date and time the load balancer was created.' }),
      ]),
    ),
    LoadBalancerName: Type.Optional(
      Type.Intersect([
        LoadBalancerNameSchema,
        Type.Any({ description: 'The name of the load balancer.' }),
      ]),
    ),
    Scheme: Type.Optional(
      Type.Intersect([
        LoadBalancerSchemeEnumSchema,
        Type.Any({
          description:
            '<p>The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes. Therefore, Internet-facing load balancers can route requests from clients over the internet.</p> <p>The nodes of an internal load balancer have only private IP addresses. The DNS name of an internal load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore, internal load balancers can route requests only from clients with access to the VPC for the load balancer.</p>',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({ description: 'The ID of the VPC for the load balancer.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        LoadBalancerStateSchema,
        Type.Any({ description: 'The state of the load balancer.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        LoadBalancerTypeEnumSchema,
        Type.Any({ description: 'The type of load balancer.' }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({ description: 'The subnets for the load balancer.' }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({ description: 'The IDs of the security groups for the load balancer.' }),
      ]),
    ),
    IpAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            'The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses).',
        }),
      ]),
    ),
    CustomerOwnedIpv4Pool: Type.Optional(
      Type.Intersect([
        CustomerOwnedIpv4PoolSchema,
        Type.Any({
          description:
            '[Application Load Balancers on Outposts] The ID of the customer-owned address pool.',
        }),
      ]),
    ),
  },
  { ref: 'LoadBalancer', description: 'Information about a load balancer.' },
)

export type LoadBalancer = Static<typeof LoadBalancerSchema>

export const LoadBalancersSchema = Type.Array(LoadBalancerSchema, { ref: 'LoadBalancers' })

export type LoadBalancers = Static<typeof LoadBalancersSchema>

export const CreateLoadBalancerOutputSchema = Type.Object(
  {
    LoadBalancers: Type.Optional(
      Type.Intersect([
        LoadBalancersSchema,
        Type.Any({ description: 'Information about the load balancer.' }),
      ]),
    ),
  },
  {
    ref: 'CreateLoadBalancerOutput',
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
  },
)

export type CreateLoadBalancerOutput = Static<typeof CreateLoadBalancerOutputSchema>

export const SubnetMappingSchema = Type.Object(
  {
    SubnetId: Type.Optional(
      Type.Intersect([SubnetIdSchema, Type.Any({ description: 'The ID of the subnet.' })]),
    ),
    AllocationId: Type.Optional(
      Type.Intersect([
        AllocationIdSchema,
        Type.Any({
          description:
            '[Network Load Balancers] The allocation ID of the Elastic IP address for an internet-facing load balancer.',
        }),
      ]),
    ),
    PrivateIPv4Address: Type.Optional(
      Type.Intersect([
        PrivateIPv4AddressSchema,
        Type.Any({
          description:
            '[Network Load Balancers] The private IPv4 address for an internal load balancer.',
        }),
      ]),
    ),
    IPv6Address: Type.Optional(
      Type.Intersect([
        IPv6AddressSchema,
        Type.Any({ description: '[Network Load Balancers] The IPv6 address.' }),
      ]),
    ),
  },
  { ref: 'SubnetMapping', description: 'Information about a subnet mapping.' },
)

export type SubnetMapping = Static<typeof SubnetMappingSchema>

export const DuplicateLoadBalancerNameExceptionSchema = Type.Any({
  ref: 'DuplicateLoadBalancerNameException',
})

export type DuplicateLoadBalancerNameException = Static<
  typeof DuplicateLoadBalancerNameExceptionSchema
>

export const TooManyLoadBalancersExceptionSchema = Type.Any({
  ref: 'TooManyLoadBalancersException',
})

export type TooManyLoadBalancersException = Static<typeof TooManyLoadBalancersExceptionSchema>

export const SubnetNotFoundExceptionSchema = Type.Any({ ref: 'SubnetNotFoundException' })

export type SubnetNotFoundException = Static<typeof SubnetNotFoundExceptionSchema>

export const InvalidSubnetExceptionSchema = Type.Any({ ref: 'InvalidSubnetException' })

export type InvalidSubnetException = Static<typeof InvalidSubnetExceptionSchema>

export const InvalidSecurityGroupExceptionSchema = Type.Any({
  ref: 'InvalidSecurityGroupException',
})

export type InvalidSecurityGroupException = Static<typeof InvalidSecurityGroupExceptionSchema>

export const InvalidSchemeExceptionSchema = Type.Any({ ref: 'InvalidSchemeException' })

export type InvalidSchemeException = Static<typeof InvalidSchemeExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const AllocationIdNotFoundExceptionSchema = Type.Any({
  ref: 'AllocationIdNotFoundException',
})

export type AllocationIdNotFoundException = Static<typeof AllocationIdNotFoundExceptionSchema>

export const AvailabilityZoneNotSupportedExceptionSchema = Type.Any({
  ref: 'AvailabilityZoneNotSupportedException',
})

export type AvailabilityZoneNotSupportedException = Static<
  typeof AvailabilityZoneNotSupportedExceptionSchema
>

export const OperationNotPermittedExceptionSchema = Type.Any({
  ref: 'OperationNotPermittedException',
})

export type OperationNotPermittedException = Static<typeof OperationNotPermittedExceptionSchema>

export const RuleArnSchema = Type.String({ ref: 'RuleArn' })

export type RuleArn = Static<typeof RuleArnSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const ConditionFieldNameSchema = Type.String({ ref: 'ConditionFieldName', maxLength: 64 })

export type ConditionFieldName = Static<typeof ConditionFieldNameSchema>

export const StringValueSchema = Type.String({ ref: 'StringValue' })

export type StringValue = Static<typeof StringValueSchema>

export const ListOfStringSchema = Type.Array(StringValueSchema, { ref: 'ListOfString' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const HostHeaderConditionConfigSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
        }),
      ]),
    ),
  },
  { ref: 'HostHeaderConditionConfig', description: 'Information about a host header condition.' },
)

export type HostHeaderConditionConfig = Static<typeof HostHeaderConditionConfigSchema>

export const PathPatternConditionConfigSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PathPatternConditionConfig', description: 'Information about a path pattern condition.' },
)

export type PathPatternConditionConfig = Static<typeof PathPatternConditionConfigSchema>

export const HttpHeaderConditionNameSchema = Type.String({ ref: 'HttpHeaderConditionName' })

export type HttpHeaderConditionName = Static<typeof HttpHeaderConditionNameSchema>

export const HttpHeaderConditionConfigSchema = Type.Object(
  {
    HttpHeaderName: Type.Optional(
      Type.Intersect([
        HttpHeaderConditionNameSchema,
        Type.Any({
          description:
            "<p>The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.</p> <p>You can't use an HTTP header condition to specify the host header. Use <a>HostHeaderConditionConfig</a> to specify a host header condition.</p>",
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>The strings to compare against the value of the HTTP header. The maximum size of each string is 128 characters. The comparison strings are case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If the same header appears multiple times in the request, we search them in order until a match is found.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the value of the HTTP header. To require that all of the strings are a match, create one condition per string.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'HttpHeaderConditionConfig',
    description:
      '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
  },
)

export type HttpHeaderConditionConfig = Static<typeof HttpHeaderConditionConfigSchema>

export const QueryStringKeyValuePairSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        StringValueSchema,
        Type.Any({ description: 'The key. You can omit the key.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([StringValueSchema, Type.Any({ description: 'The value.' })]),
    ),
  },
  { ref: 'QueryStringKeyValuePair', description: 'Information about a key/value pair.' },
)

export type QueryStringKeyValuePair = Static<typeof QueryStringKeyValuePairSchema>

export const QueryStringKeyValuePairListSchema = Type.Array(QueryStringKeyValuePairSchema, {
  ref: 'QueryStringKeyValuePairList',
})

export type QueryStringKeyValuePairList = Static<typeof QueryStringKeyValuePairListSchema>

export const QueryStringConditionConfigSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        QueryStringKeyValuePairListSchema,
        Type.Any({
          description:
            "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'QueryStringConditionConfig',
    description:
      "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
  },
)

export type QueryStringConditionConfig = Static<typeof QueryStringConditionConfigSchema>

export const HttpRequestMethodConditionConfigSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'HttpRequestMethodConditionConfig',
    description:
      '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
  },
)

export type HttpRequestMethodConditionConfig = Static<typeof HttpRequestMethodConditionConfigSchema>

export const SourceIpConditionConfigSchema = Type.Object(
  {
    Values: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceIpConditionConfig',
    description:
      '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
  },
)

export type SourceIpConditionConfig = Static<typeof SourceIpConditionConfigSchema>

export const RuleConditionSchema = Type.Object(
  {
    Field: Type.Optional(
      Type.Intersect([
        ConditionFieldNameSchema,
        Type.Any({
          description:
            '<p>The field in the HTTP request. The following are the possible values:</p> <ul> <li> <p> <code>http-header</code> </p> </li> <li> <p> <code>http-request-method</code> </p> </li> <li> <p> <code>host-header</code> </p> </li> <li> <p> <code>path-pattern</code> </p> </li> <li> <p> <code>query-string</code> </p> </li> <li> <p> <code>source-ip</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>The condition value. Specify only when <code>Field</code> is <code>host-header</code> or <code>path-pattern</code>. Alternatively, to specify multiple host names or multiple path patterns, use <code>HostHeaderConfig</code> or <code>PathPatternConfig</code>.</p> <p>If <code>Field</code> is <code>host-header</code> and you are not using <code>HostHeaderConfig</code>, you can specify a single host name (for example, my.example.com) in <code>Values</code>. A host name is case insensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>- .</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul> <p>If <code>Field</code> is <code>path-pattern</code> and you are not using <code>PathPatternConfig</code>, you can specify a single path pattern (for example, /img/*) in <code>Values</code>. A path pattern is case-sensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>_ - . $ / ~ " \' @ : +</p> </li> <li> <p>&amp; (using &amp;amp;)</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul>',
        }),
      ]),
    ),
    HostHeaderConfig: Type.Optional(
      Type.Intersect([
        HostHeaderConditionConfigSchema,
        Type.Any({
          description:
            'Information for a host header condition. Specify only when <code>Field</code> is <code>host-header</code>.',
        }),
      ]),
    ),
    PathPatternConfig: Type.Optional(
      Type.Intersect([
        PathPatternConditionConfigSchema,
        Type.Any({
          description:
            'Information for a path pattern condition. Specify only when <code>Field</code> is <code>path-pattern</code>.',
        }),
      ]),
    ),
    HttpHeaderConfig: Type.Optional(
      Type.Intersect([
        HttpHeaderConditionConfigSchema,
        Type.Any({
          description:
            'Information for an HTTP header condition. Specify only when <code>Field</code> is <code>http-header</code>.',
        }),
      ]),
    ),
    QueryStringConfig: Type.Optional(
      Type.Intersect([
        QueryStringConditionConfigSchema,
        Type.Any({
          description:
            'Information for a query string condition. Specify only when <code>Field</code> is <code>query-string</code>.',
        }),
      ]),
    ),
    HttpRequestMethodConfig: Type.Optional(
      Type.Intersect([
        HttpRequestMethodConditionConfigSchema,
        Type.Any({
          description:
            'Information for an HTTP method condition. Specify only when <code>Field</code> is <code>http-request-method</code>.',
        }),
      ]),
    ),
    SourceIpConfig: Type.Optional(
      Type.Intersect([
        SourceIpConditionConfigSchema,
        Type.Any({
          description:
            'Information for a source IP condition. Specify only when <code>Field</code> is <code>source-ip</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RuleCondition',
    description:
      '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
  },
)

export type RuleCondition = Static<typeof RuleConditionSchema>

export const RuleConditionListSchema = Type.Array(RuleConditionSchema, { ref: 'RuleConditionList' })

export type RuleConditionList = Static<typeof RuleConditionListSchema>

export const IsDefaultSchema = Type.Boolean({ ref: 'IsDefault' })

export type IsDefault = Static<typeof IsDefaultSchema>

export const RuleSchema = Type.Object(
  {
    RuleArn: Type.Optional(
      Type.Intersect([
        RuleArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The priority.' })]),
    ),
    Conditions: Type.Optional(
      Type.Intersect([
        RuleConditionListSchema,
        Type.Any({
          description:
            'The conditions. Each rule can include zero or one of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>, and zero or more of the following conditions: <code>http-header</code> and <code>query-string</code>.',
        }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        ActionsSchema,
        Type.Any({
          description:
            'The actions. Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>redirect</code>, or <code>fixed-response</code>, and it must be the last action to be performed.',
        }),
      ]),
    ),
    IsDefault: Type.Optional(
      Type.Intersect([
        IsDefaultSchema,
        Type.Any({ description: 'Indicates whether this is the default rule.' }),
      ]),
    ),
  },
  { ref: 'Rule', description: 'Information about a rule.' },
)

export type Rule = Static<typeof RuleSchema>

export const RulesSchema = Type.Array(RuleSchema, { ref: 'Rules' })

export type Rules = Static<typeof RulesSchema>

export const CreateRuleOutputSchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([RulesSchema, Type.Any({ description: 'Information about the rule.' })]),
    ),
  },
  {
    ref: 'CreateRuleOutput',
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
  },
)

export type CreateRuleOutput = Static<typeof CreateRuleOutputSchema>

export const PriorityInUseExceptionSchema = Type.Any({ ref: 'PriorityInUseException' })

export type PriorityInUseException = Static<typeof PriorityInUseExceptionSchema>

export const TooManyTargetGroupsExceptionSchema = Type.Any({ ref: 'TooManyTargetGroupsException' })

export type TooManyTargetGroupsException = Static<typeof TooManyTargetGroupsExceptionSchema>

export const TooManyRulesExceptionSchema = Type.Any({ ref: 'TooManyRulesException' })

export type TooManyRulesException = Static<typeof TooManyRulesExceptionSchema>

export const TargetGroupNameSchema = Type.String({ ref: 'TargetGroupName' })

export type TargetGroupName = Static<typeof TargetGroupNameSchema>

export const HealthCheckPortSchema = Type.String({ ref: 'HealthCheckPort' })

export type HealthCheckPort = Static<typeof HealthCheckPortSchema>

export const HealthCheckEnabledSchema = Type.Boolean({ ref: 'HealthCheckEnabled' })

export type HealthCheckEnabled = Static<typeof HealthCheckEnabledSchema>

export const HealthCheckIntervalSecondsSchema = Type.Integer({
  ref: 'HealthCheckIntervalSeconds',
  minimum: 5,
  maximum: 300,
})

export type HealthCheckIntervalSeconds = Static<typeof HealthCheckIntervalSecondsSchema>

export const HealthCheckTimeoutSecondsSchema = Type.Integer({
  ref: 'HealthCheckTimeoutSeconds',
  minimum: 2,
  maximum: 120,
})

export type HealthCheckTimeoutSeconds = Static<typeof HealthCheckTimeoutSecondsSchema>

export const HealthCheckThresholdCountSchema = Type.Integer({
  ref: 'HealthCheckThresholdCount',
  minimum: 2,
  maximum: 10,
})

export type HealthCheckThresholdCount = Static<typeof HealthCheckThresholdCountSchema>

export const PathSchema = Type.String({ ref: 'Path', minLength: 1, maxLength: 1024 })

export type Path = Static<typeof PathSchema>

export const HttpCodeSchema = Type.String({ ref: 'HttpCode' })

export type HttpCode = Static<typeof HttpCodeSchema>

export const GrpcCodeSchema = Type.String({ ref: 'GrpcCode' })

export type GrpcCode = Static<typeof GrpcCodeSchema>

export const MatcherSchema = Type.Object(
  {
    HttpCode: Type.Optional(
      Type.Intersect([
        HttpCodeSchema,
        Type.Any({
          description:
            '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
        }),
      ]),
    ),
    GrpcCode: Type.Optional(
      Type.Intersect([
        GrpcCodeSchema,
        Type.Any({
          description:
            'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
        }),
      ]),
    ),
  },
  {
    ref: 'Matcher',
    description:
      'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
  },
)

export type Matcher = Static<typeof MatcherSchema>

export const LoadBalancerArnsSchema = Type.Array(LoadBalancerArnSchema, { ref: 'LoadBalancerArns' })

export type LoadBalancerArns = Static<typeof LoadBalancerArnsSchema>

export const TargetTypeEnumSchema = Type.Union(
  [Type.Literal('instance'), Type.Literal('ip'), Type.Literal('lambda'), Type.Literal('alb')],
  { ref: 'TargetTypeEnum' },
)

export type TargetTypeEnum = Static<typeof TargetTypeEnumSchema>

export const ProtocolVersionSchema = Type.String({ ref: 'ProtocolVersion' })

export type ProtocolVersion = Static<typeof ProtocolVersionSchema>

export const TargetGroupIpAddressTypeEnumSchema = Type.Union(
  [Type.Literal('ipv4'), Type.Literal('ipv6')],
  { ref: 'TargetGroupIpAddressTypeEnum' },
)

export type TargetGroupIpAddressTypeEnum = Static<typeof TargetGroupIpAddressTypeEnumSchema>

export const TargetGroupSchema = Type.Object(
  {
    TargetGroupArn: Type.Optional(
      Type.Intersect([
        TargetGroupArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
      ]),
    ),
    TargetGroupName: Type.Optional(
      Type.Intersect([
        TargetGroupNameSchema,
        Type.Any({ description: 'The name of the target group.' }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolEnumSchema,
        Type.Any({ description: 'The protocol to use for routing traffic to the targets.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            'The port on which the targets are listening. Not used if the target is a Lambda function.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({ description: 'The ID of the VPC for the targets.' }),
      ]),
    ),
    HealthCheckProtocol: Type.Optional(
      Type.Intersect([
        ProtocolEnumSchema,
        Type.Any({
          description:
            'The protocol to use to connect with the target. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
        }),
      ]),
    ),
    HealthCheckPort: Type.Optional(
      Type.Intersect([
        HealthCheckPortSchema,
        Type.Any({ description: 'The port to use to connect with the target.' }),
      ]),
    ),
    HealthCheckEnabled: Type.Optional(
      Type.Intersect([
        HealthCheckEnabledSchema,
        Type.Any({ description: 'Indicates whether health checks are enabled.' }),
      ]),
    ),
    HealthCheckIntervalSeconds: Type.Optional(
      Type.Intersect([
        HealthCheckIntervalSecondsSchema,
        Type.Any({
          description:
            'The approximate amount of time, in seconds, between health checks of an individual target.',
        }),
      ]),
    ),
    HealthCheckTimeoutSeconds: Type.Optional(
      Type.Intersect([
        HealthCheckTimeoutSecondsSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, during which no response means a failed health check.',
        }),
      ]),
    ),
    HealthyThresholdCount: Type.Optional(
      Type.Intersect([
        HealthCheckThresholdCountSchema,
        Type.Any({
          description:
            'The number of consecutive health checks successes required before considering an unhealthy target healthy.',
        }),
      ]),
    ),
    UnhealthyThresholdCount: Type.Optional(
      Type.Intersect([
        HealthCheckThresholdCountSchema,
        Type.Any({
          description:
            'The number of consecutive health check failures required before considering the target unhealthy.',
        }),
      ]),
    ),
    HealthCheckPath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({ description: 'The destination for health checks on the targets.' }),
      ]),
    ),
    Matcher: Type.Optional(
      Type.Intersect([
        MatcherSchema,
        Type.Any({
          description:
            'The HTTP or gRPC codes to use when checking for a successful response from a target.',
        }),
      ]),
    ),
    LoadBalancerArns: Type.Optional(
      Type.Intersect([
        LoadBalancerArnsSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARN) of the load balancers that route traffic to this target group.',
        }),
      ]),
    ),
    TargetType: Type.Optional(
      Type.Intersect([
        TargetTypeEnumSchema,
        Type.Any({
          description:
            'The type of target that you must specify when registering targets with this target group. The possible values are <code>instance</code> (register targets by instance ID), <code>ip</code> (register targets by IP address), <code>lambda</code> (register a single Lambda function as a target), or <code>alb</code> (register a single Application Load Balancer as a target).',
        }),
      ]),
    ),
    ProtocolVersion: Type.Optional(
      Type.Intersect([
        ProtocolVersionSchema,
        Type.Any({
          description:
            '[HTTP/HTTPS protocol] The protocol version. The possible values are <code>GRPC</code>, <code>HTTP1</code>, and <code>HTTP2</code>.',
        }),
      ]),
    ),
    IpAddressType: Type.Optional(
      Type.Intersect([
        TargetGroupIpAddressTypeEnumSchema,
        Type.Any({
          description:
            'The type of IP address used for this target group. The possible values are <code>ipv4</code> and <code>ipv6</code>. This is an optional parameter. If not specified, the IP address type defaults to <code>ipv4</code>.',
        }),
      ]),
    ),
  },
  { ref: 'TargetGroup', description: 'Information about a target group.' },
)

export type TargetGroup = Static<typeof TargetGroupSchema>

export const TargetGroupsSchema = Type.Array(TargetGroupSchema, { ref: 'TargetGroups' })

export type TargetGroups = Static<typeof TargetGroupsSchema>

export const CreateTargetGroupOutputSchema = Type.Object(
  {
    TargetGroups: Type.Optional(
      Type.Intersect([
        TargetGroupsSchema,
        Type.Any({ description: 'Information about the target group.' }),
      ]),
    ),
  },
  {
    ref: 'CreateTargetGroupOutput',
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
  },
)

export type CreateTargetGroupOutput = Static<typeof CreateTargetGroupOutputSchema>

export const DuplicateTargetGroupNameExceptionSchema = Type.Any({
  ref: 'DuplicateTargetGroupNameException',
})

export type DuplicateTargetGroupNameException = Static<
  typeof DuplicateTargetGroupNameExceptionSchema
>

export const DeleteListenerOutputSchema = Type.Object({}, { ref: 'DeleteListenerOutput' })

export type DeleteListenerOutput = Static<typeof DeleteListenerOutputSchema>

export const DeleteLoadBalancerOutputSchema = Type.Object({}, { ref: 'DeleteLoadBalancerOutput' })

export type DeleteLoadBalancerOutput = Static<typeof DeleteLoadBalancerOutputSchema>

export const DeleteRuleOutputSchema = Type.Object({}, { ref: 'DeleteRuleOutput' })

export type DeleteRuleOutput = Static<typeof DeleteRuleOutputSchema>

export const DeleteTargetGroupOutputSchema = Type.Object({}, { ref: 'DeleteTargetGroupOutput' })

export type DeleteTargetGroupOutput = Static<typeof DeleteTargetGroupOutputSchema>

export const DeregisterTargetsOutputSchema = Type.Object({}, { ref: 'DeregisterTargetsOutput' })

export type DeregisterTargetsOutput = Static<typeof DeregisterTargetsOutputSchema>

export const TargetIdSchema = Type.String({ ref: 'TargetId' })

export type TargetId = Static<typeof TargetIdSchema>

export const TargetDescriptionSchema = Type.Object(
  {
    Id: Type.Intersect([
      TargetIdSchema,
      Type.Any({
        description:
          'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
      }),
    ]),
    Port: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        ZoneNameSchema,
        Type.Any({
          description:
            '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'TargetDescription', description: 'Information about a target.' },
)

export type TargetDescription = Static<typeof TargetDescriptionSchema>

export const InvalidTargetExceptionSchema = Type.Any({ ref: 'InvalidTargetException' })

export type InvalidTargetException = Static<typeof InvalidTargetExceptionSchema>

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
            '<p>The name of the limit. The possible values are:</p> <ul> <li> <p>application-load-balancers</p> </li> <li> <p>condition-values-per-alb-rule</p> </li> <li> <p>condition-wildcards-per-alb-rule</p> </li> <li> <p>gateway-load-balancers</p> </li> <li> <p>gateway-load-balancers-per-vpc</p> </li> <li> <p>geneve-target-groups</p> </li> <li> <p>listeners-per-application-load-balancer</p> </li> <li> <p>listeners-per-network-load-balancer</p> </li> <li> <p>network-load-balancers</p> </li> <li> <p>rules-per-application-load-balancer</p> </li> <li> <p>target-groups</p> </li> <li> <p>target-groups-per-action-on-application-load-balancer</p> </li> <li> <p>target-groups-per-action-on-network-load-balancer</p> </li> <li> <p>target-groups-per-application-load-balancer</p> </li> <li> <p>targets-per-application-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-gateway-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-network-load-balancer</p> </li> <li> <p>targets-per-network-load-balancer</p> </li> </ul>',
        }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([MaxSchema, Type.Any({ description: 'The maximum value of the limit.' })]),
    ),
  },
  {
    ref: 'Limit',
    description:
      'Information about an Elastic Load Balancing resource limit for your Amazon Web Services account.',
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
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountLimitsOutput' },
)

export type DescribeAccountLimitsOutput = Static<typeof DescribeAccountLimitsOutputSchema>

export const DescribeListenerCertificatesOutputSchema = Type.Object(
  {
    Certificates: Type.Optional(
      Type.Intersect([
        CertificateListSchema,
        Type.Any({ description: 'Information about the certificates.' }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeListenerCertificatesOutput' },
)

export type DescribeListenerCertificatesOutput = Static<
  typeof DescribeListenerCertificatesOutputSchema
>

export const DescribeListenersOutputSchema = Type.Object(
  {
    Listeners: Type.Optional(
      Type.Intersect([
        ListenersSchema,
        Type.Any({ description: 'Information about the listeners.' }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeListenersOutput',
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
  },
)

export type DescribeListenersOutput = Static<typeof DescribeListenersOutputSchema>

export const LoadBalancerAttributeKeySchema = Type.String({
  ref: 'LoadBalancerAttributeKey',
  pattern: '^[a-zA-Z0-9._]+$',
  maxLength: 256,
})

export type LoadBalancerAttributeKey = Static<typeof LoadBalancerAttributeKeySchema>

export const LoadBalancerAttributeValueSchema = Type.String({
  ref: 'LoadBalancerAttributeValue',
  maxLength: 1024,
})

export type LoadBalancerAttributeValue = Static<typeof LoadBalancerAttributeValueSchema>

export const LoadBalancerAttributeSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        LoadBalancerAttributeKeySchema,
        Type.Any({
          description:
            '<p>The name of the attribute.</p> <p>The following attributes are supported by all load balancers:</p> <ul> <li> <p> <code>deletion_protection.enabled</code> - Indicates whether deletion protection is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>load_balancing.cross_zone.enabled</code> - Indicates whether cross-zone load balancing is enabled. The possible values are <code>true</code> and <code>false</code>. The default for Network Load Balancers and Gateway Load Balancers is <code>false</code>. The default for Application Load Balancers is <code>true</code>, and cannot be changed.</p> </li> </ul> <p>The following attributes are supported by both Application Load Balancers and Network Load Balancers:</p> <ul> <li> <p> <code>access_logs.s3.enabled</code> - Indicates whether access logs are enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>access_logs.s3.bucket</code> - The name of the S3 bucket for the access logs. This attribute is required if access logs are enabled. The bucket must exist in the same region as the load balancer and have a bucket policy that grants Elastic Load Balancing permissions to write to the bucket.</p> </li> <li> <p> <code>access_logs.s3.prefix</code> - The prefix for the location in the S3 bucket for the access logs.</p> </li> <li> <p> <code>ipv6.deny_all_igw_traffic</code> - Blocks internet gateway (IGW) access to the load balancer. It is set to <code>false</code> for internet-facing load balancers and <code>true</code> for internal load balancers, preventing unintended access to your internal load balancer through an internet gateway.</p> </li> </ul> <p>The following attributes are supported by only Application Load Balancers:</p> <ul> <li> <p> <code>idle_timeout.timeout_seconds</code> - The idle timeout value, in seconds. The valid range is 1-4000 seconds. The default is 60 seconds.</p> </li> <li> <p> <code>routing.http.desync_mitigation_mode</code> - Determines how the load balancer handles requests that might pose a security risk to your application. The possible values are <code>monitor</code>, <code>defensive</code>, and <code>strictest</code>. The default is <code>defensive</code>.</p> </li> <li> <p> <code>routing.http.drop_invalid_header_fields.enabled</code> - Indicates whether HTTP headers with invalid header fields are removed by the load balancer (<code>true</code>) or routed to targets (<code>false</code>). The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.preserve_host_header.enabled</code> - Indicates whether the Application Load Balancer should preserve the <code>Host</code> header in the HTTP request and send it to the target without any change. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.x_amzn_tls_version_and_cipher_suite.enabled</code> - Indicates whether the two headers (<code>x-amzn-tls-version</code> and <code>x-amzn-tls-cipher-suite</code>), which contain information about the negotiated TLS version and cipher suite, are added to the client request before sending it to the target. The <code>x-amzn-tls-version</code> header has information about the TLS protocol version negotiated with the client, and the <code>x-amzn-tls-cipher-suite</code> header has information about the cipher suite negotiated with the client. Both headers are in OpenSSL format. The possible values for the attribute are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.xff_client_port.enabled</code> - Indicates whether the <code>X-Forwarded-For</code> header should preserve the source port that the client used to connect to the load balancer. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.xff_header_processing.mode</code> - Enables you to modify, preserve, or remove the <code>X-Forwarded-For</code> header in the HTTP request before the Application Load Balancer sends the request to the target. The possible values are <code>append</code>, <code>preserve</code>, and <code>remove</code>. The default is <code>append</code>.</p> <ul> <li> <p>If the value is <code>append</code>, the Application Load Balancer adds the client IP address (of the last hop) to the <code>X-Forwarded-For</code> header in the HTTP request before it sends it to targets.</p> </li> <li> <p>If the value is <code>preserve</code> the Application Load Balancer preserves the <code>X-Forwarded-For</code> header in the HTTP request, and sends it to targets without any change.</p> </li> <li> <p>If the value is <code>remove</code>, the Application Load Balancer removes the <code>X-Forwarded-For</code> header in the HTTP request before it sends it to targets.</p> </li> </ul> </li> <li> <p> <code>routing.http2.enabled</code> - Indicates whether HTTP/2 is enabled. The possible values are <code>true</code> and <code>false</code>. The default is <code>true</code>. Elastic Load Balancing requires that message header names contain only alphanumeric characters and hyphens.</p> </li> <li> <p> <code>waf.fail_open.enabled</code> - Indicates whether to allow a WAF-enabled load balancer to route requests to targets if it is unable to forward the request to Amazon Web Services WAF. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        LoadBalancerAttributeValueSchema,
        Type.Any({ description: 'The value of the attribute.' }),
      ]),
    ),
  },
  { ref: 'LoadBalancerAttribute', description: 'Information about a load balancer attribute.' },
)

export type LoadBalancerAttribute = Static<typeof LoadBalancerAttributeSchema>

export const LoadBalancerAttributesSchema = Type.Array(LoadBalancerAttributeSchema, {
  ref: 'LoadBalancerAttributes',
  maxItems: 20,
})

export type LoadBalancerAttributes = Static<typeof LoadBalancerAttributesSchema>

export const DescribeLoadBalancerAttributesOutputSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        LoadBalancerAttributesSchema,
        Type.Any({ description: 'Information about the load balancer attributes.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeLoadBalancerAttributesOutput',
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
  },
)

export type DescribeLoadBalancerAttributesOutput = Static<
  typeof DescribeLoadBalancerAttributesOutputSchema
>

export const DescribeLoadBalancersOutputSchema = Type.Object(
  {
    LoadBalancers: Type.Optional(
      Type.Intersect([
        LoadBalancersSchema,
        Type.Any({ description: 'Information about the load balancers.' }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeLoadBalancersOutput',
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
  },
)

export type DescribeLoadBalancersOutput = Static<typeof DescribeLoadBalancersOutputSchema>

export const DescribeRulesOutputSchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([RulesSchema, Type.Any({ description: 'Information about the rules.' })]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeRulesOutput',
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
  },
)

export type DescribeRulesOutput = Static<typeof DescribeRulesOutputSchema>

export const SslProtocolSchema = Type.String({ ref: 'SslProtocol' })

export type SslProtocol = Static<typeof SslProtocolSchema>

export const SslProtocolsSchema = Type.Array(SslProtocolSchema, { ref: 'SslProtocols' })

export type SslProtocols = Static<typeof SslProtocolsSchema>

export const CipherNameSchema = Type.String({ ref: 'CipherName' })

export type CipherName = Static<typeof CipherNameSchema>

export const CipherPrioritySchema = Type.Integer({ ref: 'CipherPriority' })

export type CipherPriority = Static<typeof CipherPrioritySchema>

export const CipherSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([CipherNameSchema, Type.Any({ description: 'The name of the cipher.' })]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        CipherPrioritySchema,
        Type.Any({ description: 'The priority of the cipher.' }),
      ]),
    ),
  },
  { ref: 'Cipher', description: 'Information about a cipher used in a policy.' },
)

export type Cipher = Static<typeof CipherSchema>

export const CiphersSchema = Type.Array(CipherSchema, { ref: 'Ciphers' })

export type Ciphers = Static<typeof CiphersSchema>

export const SslPolicySchema = Type.Object(
  {
    SslProtocols: Type.Optional(
      Type.Intersect([SslProtocolsSchema, Type.Any({ description: 'The protocols.' })]),
    ),
    Ciphers: Type.Optional(
      Type.Intersect([CiphersSchema, Type.Any({ description: 'The ciphers.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([SslPolicyNameSchema, Type.Any({ description: 'The name of the policy.' })]),
    ),
    SupportedLoadBalancerTypes: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: ' The supported load balancers. ' }),
      ]),
    ),
  },
  { ref: 'SslPolicy', description: 'Information about a policy used for SSL negotiation.' },
)

export type SslPolicy = Static<typeof SslPolicySchema>

export const SslPoliciesSchema = Type.Array(SslPolicySchema, { ref: 'SslPolicies' })

export type SslPolicies = Static<typeof SslPoliciesSchema>

export const DescribeSSLPoliciesOutputSchema = Type.Object(
  {
    SslPolicies: Type.Optional(
      Type.Intersect([
        SslPoliciesSchema,
        Type.Any({ description: 'Information about the security policies.' }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeSSLPoliciesOutput',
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
  },
)

export type DescribeSSLPoliciesOutput = Static<typeof DescribeSSLPoliciesOutputSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1 })

export type TagList = Static<typeof TagListSchema>

export const TagDescriptionSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'Information about the tags.' })]),
    ),
  },
  { ref: 'TagDescription', description: 'The tags associated with a resource.' },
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
  },
)

export type DescribeTagsOutput = Static<typeof DescribeTagsOutputSchema>

export const TargetGroupAttributeKeySchema = Type.String({
  ref: 'TargetGroupAttributeKey',
  pattern: '^[a-zA-Z0-9._]+$',
  maxLength: 256,
})

export type TargetGroupAttributeKey = Static<typeof TargetGroupAttributeKeySchema>

export const TargetGroupAttributeValueSchema = Type.String({ ref: 'TargetGroupAttributeValue' })

export type TargetGroupAttributeValue = Static<typeof TargetGroupAttributeValueSchema>

export const TargetGroupAttributeSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TargetGroupAttributeKeySchema,
        Type.Any({
          description:
            "<p>The name of the attribute.</p> <p>The following attributes are supported by all load balancers:</p> <ul> <li> <p> <code>deregistration_delay.timeout_seconds</code> - The amount of time, in seconds, for Elastic Load Balancing to wait before changing the state of a deregistering target from <code>draining</code> to <code>unused</code>. The range is 0-3600 seconds. The default value is 300 seconds. If the target is a Lambda function, this attribute is not supported.</p> </li> <li> <p> <code>stickiness.enabled</code> - Indicates whether target stickiness is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>stickiness.type</code> - Indicates the type of stickiness. The possible values are:</p> <ul> <li> <p> <code>lb_cookie</code> and <code>app_cookie</code> for Application Load Balancers.</p> </li> <li> <p> <code>source_ip</code> for Network Load Balancers.</p> </li> <li> <p> <code>source_ip_dest_ip</code> and <code>source_ip_dest_ip_proto</code> for Gateway Load Balancers.</p> </li> </ul> </li> </ul> <p>The following attributes are supported by Application Load Balancers and Network Load Balancers:</p> <ul> <li> <p> <code>load_balancing.cross_zone.enabled</code> - Indicates whether cross zone load balancing is enabled. The value is <code>true</code>, <code>false</code> or <code>use_load_balancer_configuration</code>. The default is <code>use_load_balancer_configuration</code>.</p> </li> <li> <p> <code>target_group_health.dns_failover.minimum_healthy_targets.count</code> - The minimum number of targets that must be healthy. If the number of healthy targets is below this value, mark the zone as unhealthy in DNS, so that traffic is routed only to healthy zones. The possible values are <code>off</code> or an integer from 1 to the maximum number of targets. The default is <code>off</code>.</p> </li> <li> <p> <code>target_group_health.dns_failover.minimum_healthy_targets.percentage</code> - The minimum percentage of targets that must be healthy. If the percentage of healthy targets is below this value, mark the zone as unhealthy in DNS, so that traffic is routed only to healthy zones. The possible values are <code>off</code> or an integer from 1 to 100. The default is <code>off</code>.</p> </li> <li> <p> <code>target_group_health.unhealthy_state_routing.minimum_healthy_targets.count</code> - The minimum number of targets that must be healthy. If the number of healthy targets is below this value, send traffic to all targets, including unhealthy targets. The possible values are 1 to the maximum number of targets. The default is 1.</p> </li> <li> <p> <code>target_group_health.unhealthy_state_routing.minimum_healthy_targets.percentage</code> - The minimum percentage of targets that must be healthy. If the percentage of healthy targets is below this value, send traffic to all targets, including unhealthy targets. The possible values are <code>off</code> or an integer from 1 to 100. The default is <code>off</code>.</p> </li> </ul> <p>The following attributes are supported only if the load balancer is an Application Load Balancer and the target is an instance or an IP address:</p> <ul> <li> <p> <code>load_balancing.algorithm.type</code> - The load balancing algorithm determines how the load balancer selects targets when routing requests. The value is <code>round_robin</code> or <code>least_outstanding_requests</code>. The default is <code>round_robin</code>.</p> </li> <li> <p> <code>slow_start.duration_seconds</code> - The time period, in seconds, during which a newly registered target receives an increasing share of the traffic to the target group. After this time period ends, the target receives its full share of traffic. The range is 30-900 seconds (15 minutes). The default is 0 seconds (disabled).</p> </li> <li> <p> <code>stickiness.app_cookie.cookie_name</code> - Indicates the name of the application-based cookie. Names that start with the following prefixes are not allowed: <code>AWSALB</code>, <code>AWSALBAPP</code>, and <code>AWSALBTG</code>; they're reserved for use by the load balancer.</p> </li> <li> <p> <code>stickiness.app_cookie.duration_seconds</code> - The time period, in seconds, during which requests from a client should be routed to the same target. After this time period expires, the application-based cookie is considered stale. The range is 1 second to 1 week (604800 seconds). The default value is 1 day (86400 seconds).</p> </li> <li> <p> <code>stickiness.lb_cookie.duration_seconds</code> - The time period, in seconds, during which requests from a client should be routed to the same target. After this time period expires, the load balancer-generated cookie is considered stale. The range is 1 second to 1 week (604800 seconds). The default value is 1 day (86400 seconds). </p> </li> </ul> <p>The following attribute is supported only if the load balancer is an Application Load Balancer and the target is a Lambda function:</p> <ul> <li> <p> <code>lambda.multi_value_headers.enabled</code> - Indicates whether the request and response headers that are exchanged between the load balancer and the Lambda function include arrays of values or strings. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>. If the value is <code>false</code> and the request contains a duplicate header field name or query parameter key, the load balancer uses the last value sent by the client.</p> </li> </ul> <p>The following attributes are supported only by Network Load Balancers:</p> <ul> <li> <p> <code>deregistration_delay.connection_termination.enabled</code> - Indicates whether the load balancer terminates connections at the end of the deregistration timeout. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>preserve_client_ip.enabled</code> - Indicates whether client IP preservation is enabled. The value is <code>true</code> or <code>false</code>. The default is disabled if the target group type is IP address and the target group protocol is TCP or TLS. Otherwise, the default is enabled. Client IP preservation cannot be disabled for UDP and TCP_UDP target groups.</p> </li> <li> <p> <code>proxy_protocol_v2.enabled</code> - Indicates whether Proxy Protocol version 2 is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>. </p> </li> </ul> <p>The following attributes are supported only by Gateway Load Balancers:</p> <ul> <li> <p> <code>target_failover.on_deregistration</code> - Indicates how the Gateway Load Balancer handles existing flows when a target is deregistered. The possible values are <code>rebalance</code> and <code>no_rebalance</code>. The default is <code>no_rebalance</code>. The two attributes (<code>target_failover.on_deregistration</code> and <code>target_failover.on_unhealthy</code>) can't be set independently. The value you set for both attributes must be the same. </p> </li> <li> <p> <code>target_failover.on_unhealthy</code> - Indicates how the Gateway Load Balancer handles existing flows when a target is unhealthy. The possible values are <code>rebalance</code> and <code>no_rebalance</code>. The default is <code>no_rebalance</code>. The two attributes (<code>target_failover.on_deregistration</code> and <code>target_failover.on_unhealthy</code>) cannot be set independently. The value you set for both attributes must be the same. </p> </li> </ul>",
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        TargetGroupAttributeValueSchema,
        Type.Any({ description: 'The value of the attribute.' }),
      ]),
    ),
  },
  { ref: 'TargetGroupAttribute', description: 'Information about a target group attribute.' },
)

export type TargetGroupAttribute = Static<typeof TargetGroupAttributeSchema>

export const TargetGroupAttributesSchema = Type.Array(TargetGroupAttributeSchema, {
  ref: 'TargetGroupAttributes',
})

export type TargetGroupAttributes = Static<typeof TargetGroupAttributesSchema>

export const DescribeTargetGroupAttributesOutputSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        TargetGroupAttributesSchema,
        Type.Any({ description: 'Information about the target group attributes' }),
      ]),
    ),
  },
  {
    ref: 'DescribeTargetGroupAttributesOutput',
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
  },
)

export type DescribeTargetGroupAttributesOutput = Static<
  typeof DescribeTargetGroupAttributesOutputSchema
>

export const DescribeTargetGroupsOutputSchema = Type.Object(
  {
    TargetGroups: Type.Optional(
      Type.Intersect([
        TargetGroupsSchema,
        Type.Any({ description: 'Information about the target groups.' }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeTargetGroupsOutput',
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
  },
)

export type DescribeTargetGroupsOutput = Static<typeof DescribeTargetGroupsOutputSchema>

export const TargetHealthStateEnumSchema = Type.Union(
  [
    Type.Literal('initial'),
    Type.Literal('healthy'),
    Type.Literal('unhealthy'),
    Type.Literal('unused'),
    Type.Literal('draining'),
    Type.Literal('unavailable'),
  ],
  { ref: 'TargetHealthStateEnum' },
)

export type TargetHealthStateEnum = Static<typeof TargetHealthStateEnumSchema>

export const TargetHealthReasonEnumSchema = Type.Union(
  [
    Type.Literal('Elb.RegistrationInProgress'),
    Type.Literal('Elb.InitialHealthChecking'),
    Type.Literal('Target.ResponseCodeMismatch'),
    Type.Literal('Target.Timeout'),
    Type.Literal('Target.FailedHealthChecks'),
    Type.Literal('Target.NotRegistered'),
    Type.Literal('Target.NotInUse'),
    Type.Literal('Target.DeregistrationInProgress'),
    Type.Literal('Target.InvalidState'),
    Type.Literal('Target.IpUnusable'),
    Type.Literal('Target.HealthCheckDisabled'),
    Type.Literal('Elb.InternalError'),
  ],
  { ref: 'TargetHealthReasonEnum' },
)

export type TargetHealthReasonEnum = Static<typeof TargetHealthReasonEnumSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const TargetHealthSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        TargetHealthStateEnumSchema,
        Type.Any({ description: 'The state of the target.' }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        TargetHealthReasonEnumSchema,
        Type.Any({
          description:
            '<p>The reason code.</p> <p>If the target state is <code>healthy</code>, a reason code is not provided.</p> <p>If the target state is <code>initial</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Elb.RegistrationInProgress</code> - The target is in the process of being registered with the load balancer.</p> </li> <li> <p> <code>Elb.InitialHealthChecking</code> - The load balancer is still sending the target the minimum number of health checks required to determine its health status.</p> </li> </ul> <p>If the target state is <code>unhealthy</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Target.ResponseCodeMismatch</code> - The health checks did not return an expected HTTP code. Applies only to Application Load Balancers and Gateway Load Balancers.</p> </li> <li> <p> <code>Target.Timeout</code> - The health check requests timed out. Applies only to Application Load Balancers and Gateway Load Balancers.</p> </li> <li> <p> <code>Target.FailedHealthChecks</code> - The load balancer received an error while establishing a connection to the target or the target response was malformed.</p> </li> <li> <p> <code>Elb.InternalError</code> - The health checks failed due to an internal error. Applies only to Application Load Balancers.</p> </li> </ul> <p>If the target state is <code>unused</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Target.NotRegistered</code> - The target is not registered with the target group.</p> </li> <li> <p> <code>Target.NotInUse</code> - The target group is not used by any load balancer or the target is in an Availability Zone that is not enabled for its load balancer.</p> </li> <li> <p> <code>Target.InvalidState</code> - The target is in the stopped or terminated state.</p> </li> <li> <p> <code>Target.IpUnusable</code> - The target IP address is reserved for use by a load balancer.</p> </li> </ul> <p>If the target state is <code>draining</code>, the reason code can be the following value:</p> <ul> <li> <p> <code>Target.DeregistrationInProgress</code> - The target is in the process of being deregistered and the deregistration delay period has not expired.</p> </li> </ul> <p>If the target state is <code>unavailable</code>, the reason code can be the following value:</p> <ul> <li> <p> <code>Target.HealthCheckDisabled</code> - Health checks are disabled for the target group. Applies only to Application Load Balancers.</p> </li> <li> <p> <code>Elb.InternalError</code> - Target health is unavailable due to an internal error. Applies only to Network Load Balancers.</p> </li> </ul>',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description of the target health that provides additional details. If the state is <code>healthy</code>, a description is not provided.',
        }),
      ]),
    ),
  },
  { ref: 'TargetHealth', description: 'Information about the current health of a target.' },
)

export type TargetHealth = Static<typeof TargetHealthSchema>

export const TargetHealthDescriptionSchema = Type.Object(
  {
    Target: Type.Optional(
      Type.Intersect([
        TargetDescriptionSchema,
        Type.Any({ description: 'The description of the target.' }),
      ]),
    ),
    HealthCheckPort: Type.Optional(
      Type.Intersect([
        HealthCheckPortSchema,
        Type.Any({ description: 'The port to use to connect with the target.' }),
      ]),
    ),
    TargetHealth: Type.Optional(
      Type.Intersect([
        TargetHealthSchema,
        Type.Any({ description: 'The health information for the target.' }),
      ]),
    ),
  },
  { ref: 'TargetHealthDescription', description: 'Information about the health of a target.' },
)

export type TargetHealthDescription = Static<typeof TargetHealthDescriptionSchema>

export const TargetHealthDescriptionsSchema = Type.Array(TargetHealthDescriptionSchema, {
  ref: 'TargetHealthDescriptions',
})

export type TargetHealthDescriptions = Static<typeof TargetHealthDescriptionsSchema>

export const DescribeTargetHealthOutputSchema = Type.Object(
  {
    TargetHealthDescriptions: Type.Optional(
      Type.Intersect([
        TargetHealthDescriptionsSchema,
        Type.Any({ description: 'Information about the health of the targets.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeTargetHealthOutput',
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
  },
)

export type DescribeTargetHealthOutput = Static<typeof DescribeTargetHealthOutputSchema>

export const HealthUnavailableExceptionSchema = Type.Any({ ref: 'HealthUnavailableException' })

export type HealthUnavailableException = Static<typeof HealthUnavailableExceptionSchema>

export const ModifyListenerOutputSchema = Type.Object(
  {
    Listeners: Type.Optional(
      Type.Intersect([
        ListenersSchema,
        Type.Any({ description: 'Information about the modified listener.' }),
      ]),
    ),
  },
  {
    ref: 'ModifyListenerOutput',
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
  },
)

export type ModifyListenerOutput = Static<typeof ModifyListenerOutputSchema>

export const ModifyLoadBalancerAttributesOutputSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        LoadBalancerAttributesSchema,
        Type.Any({ description: 'Information about the load balancer attributes.' }),
      ]),
    ),
  },
  {
    ref: 'ModifyLoadBalancerAttributesOutput',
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
  },
)

export type ModifyLoadBalancerAttributesOutput = Static<
  typeof ModifyLoadBalancerAttributesOutputSchema
>

export const ModifyRuleOutputSchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([
        RulesSchema,
        Type.Any({ description: 'Information about the modified rule.' }),
      ]),
    ),
  },
  {
    ref: 'ModifyRuleOutput',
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
  },
)

export type ModifyRuleOutput = Static<typeof ModifyRuleOutputSchema>

export const ModifyTargetGroupOutputSchema = Type.Object(
  {
    TargetGroups: Type.Optional(
      Type.Intersect([
        TargetGroupsSchema,
        Type.Any({ description: 'Information about the modified target group.' }),
      ]),
    ),
  },
  {
    ref: 'ModifyTargetGroupOutput',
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
  },
)

export type ModifyTargetGroupOutput = Static<typeof ModifyTargetGroupOutputSchema>

export const ModifyTargetGroupAttributesOutputSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        TargetGroupAttributesSchema,
        Type.Any({ description: 'Information about the attributes.' }),
      ]),
    ),
  },
  {
    ref: 'ModifyTargetGroupAttributesOutput',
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
  },
)

export type ModifyTargetGroupAttributesOutput = Static<
  typeof ModifyTargetGroupAttributesOutputSchema
>

export const RegisterTargetsOutputSchema = Type.Object({}, { ref: 'RegisterTargetsOutput' })

export type RegisterTargetsOutput = Static<typeof RegisterTargetsOutputSchema>

export const RemoveListenerCertificatesOutputSchema = Type.Object(
  {},
  { ref: 'RemoveListenerCertificatesOutput' },
)

export type RemoveListenerCertificatesOutput = Static<typeof RemoveListenerCertificatesOutputSchema>

export const RemoveTagsOutputSchema = Type.Object({}, { ref: 'RemoveTagsOutput' })

export type RemoveTagsOutput = Static<typeof RemoveTagsOutputSchema>

export const SetIpAddressTypeOutputSchema = Type.Object(
  {
    IpAddressType: Type.Optional(
      Type.Intersect([IpAddressTypeSchema, Type.Any({ description: 'The IP address type.' })]),
    ),
  },
  { ref: 'SetIpAddressTypeOutput' },
)

export type SetIpAddressTypeOutput = Static<typeof SetIpAddressTypeOutputSchema>

export const SetRulePrioritiesOutputSchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([RulesSchema, Type.Any({ description: 'Information about the rules.' })]),
    ),
  },
  {
    ref: 'SetRulePrioritiesOutput',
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
  },
)

export type SetRulePrioritiesOutput = Static<typeof SetRulePrioritiesOutputSchema>

export const RulePrioritySchema = Type.Integer({ ref: 'RulePriority', minimum: 1, maximum: 50000 })

export type RulePriority = Static<typeof RulePrioritySchema>

export const RulePriorityPairSchema = Type.Object(
  {
    RuleArn: Type.Optional(
      Type.Intersect([
        RuleArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([RulePrioritySchema, Type.Any({ description: 'The rule priority.' })]),
    ),
  },
  {
    ref: 'RulePriorityPair',
    description: 'Information about the priorities for the rules for a listener.',
  },
)

export type RulePriorityPair = Static<typeof RulePriorityPairSchema>

export const SetSecurityGroupsOutputSchema = Type.Object(
  {
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({
          description: 'The IDs of the security groups associated with the load balancer.',
        }),
      ]),
    ),
  },
  { ref: 'SetSecurityGroupsOutput', examples: [{ SecurityGroupIds: ['sg-5943793c'] }] },
)

export type SetSecurityGroupsOutput = Static<typeof SetSecurityGroupsOutputSchema>

export const SetSubnetsOutputSchema = Type.Object(
  {
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({ description: 'Information about the subnets.' }),
      ]),
    ),
    IpAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({ description: '[Network Load Balancers] The IP address type.' }),
      ]),
    ),
  },
  {
    ref: 'SetSubnetsOutput',
    examples: [
      {
        AvailabilityZones: [
          { SubnetId: 'subnet-8360a9e7', ZoneName: 'us-west-2a' },
          { SubnetId: 'subnet-b7d581c0', ZoneName: 'us-west-2b' },
        ],
      },
    ],
  },
)

export type SetSubnetsOutput = Static<typeof SetSubnetsOutputSchema>

export const AddListenerCertificatesInputSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      ListenerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ]),
    Certificates: Type.Intersect([
      CertificateListSchema,
      Type.Any({
        description:
          'The certificate to add. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
      }),
    ]),
  },
  { ref: 'AddListenerCertificatesInput' },
)

export type AddListenerCertificatesInput = Static<typeof AddListenerCertificatesInputSchema>

export const ResourceArnsSchema = Type.Array(ResourceArnSchema, { ref: 'ResourceArns' })

export type ResourceArns = Static<typeof ResourceArnsSchema>

export const AddTagsInputSchema = Type.Object(
  {
    ResourceArns: Type.Intersect([
      ResourceArnsSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    Tags: Type.Intersect([TagListSchema, Type.Any({ description: 'The tags.' })]),
  },
  { ref: 'AddTagsInput' },
)

export type AddTagsInput = Static<typeof AddTagsInputSchema>

export const AuthenticateCognitoActionAuthenticationRequestParamNameSchema = Type.String({
  ref: 'AuthenticateCognitoActionAuthenticationRequestParamName',
})

export type AuthenticateCognitoActionAuthenticationRequestParamName = Static<
  typeof AuthenticateCognitoActionAuthenticationRequestParamNameSchema
>

export const AuthenticateOidcActionAuthenticationRequestParamNameSchema = Type.String({
  ref: 'AuthenticateOidcActionAuthenticationRequestParamName',
})

export type AuthenticateOidcActionAuthenticationRequestParamName = Static<
  typeof AuthenticateOidcActionAuthenticationRequestParamNameSchema
>

export const CreateListenerInputSchema = Type.Object(
  {
    LoadBalancerArn: Type.Intersect([
      LoadBalancerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ]),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolEnumSchema,
        Type.Any({
          description:
            'The protocol for connections from clients to the load balancer. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, and TCP_UDP. You can’t specify the UDP or TCP_UDP protocol if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            'The port on which the load balancer is listening. You cannot specify a port for a Gateway Load Balancer.',
        }),
      ]),
    ),
    SslPolicy: Type.Optional(
      Type.Intersect([
        SslPolicyNameSchema,
        Type.Any({
          description:
            '<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
        }),
      ]),
    ),
    Certificates: Type.Optional(
      Type.Intersect([
        CertificateListSchema,
        Type.Any({
          description:
            '[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
        }),
      ]),
    ),
    DefaultActions: Type.Intersect([
      ActionsSchema,
      Type.Any({ description: 'The actions for the default rule.' }),
    ]),
    AlpnPolicy: Type.Optional(
      Type.Intersect([
        AlpnPolicyNameSchema,
        Type.Any({
          description:
            '<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to assign to the listener.' }),
      ]),
    ),
  },
  { ref: 'CreateListenerInput' },
)

export type CreateListenerInput = Static<typeof CreateListenerInputSchema>

export const SubnetsSchema = Type.Array(SubnetIdSchema, { ref: 'Subnets' })

export type Subnets = Static<typeof SubnetsSchema>

export const SubnetMappingsSchema = Type.Array(SubnetMappingSchema, { ref: 'SubnetMappings' })

export type SubnetMappings = Static<typeof SubnetMappingsSchema>

export const CreateLoadBalancerInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      LoadBalancerNameSchema,
      Type.Any({
        description:
          '<p>The name of the load balancer.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, must not begin or end with a hyphen, and must not begin with "internal-".</p>',
      }),
    ]),
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetsSchema,
        Type.Any({
          description:
            '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both. To specify an Elastic IP address, specify subnet mappings instead of subnets.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones.</p>',
        }),
      ]),
    ),
    SubnetMappings: Type.Optional(
      Type.Intersect([
        SubnetMappingsSchema,
        Type.Any({
          description:
            '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p>',
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({
          description:
            '[Application Load Balancers] The IDs of the security groups for the load balancer.',
        }),
      ]),
    ),
    Scheme: Type.Optional(
      Type.Intersect([
        LoadBalancerSchemeEnumSchema,
        Type.Any({
          description:
            '<p>The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes. Therefore, Internet-facing load balancers can route requests from clients over the internet.</p> <p>The nodes of an internal load balancer have only private IP addresses. The DNS name of an internal load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore, internal load balancers can route requests only from clients with access to the VPC for the load balancer.</p> <p>The default is an Internet-facing load balancer.</p> <p>You cannot specify a scheme for a Gateway Load Balancer.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to assign to the load balancer.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        LoadBalancerTypeEnumSchema,
        Type.Any({
          description: 'The type of load balancer. The default is <code>application</code>.',
        }),
      ]),
    ),
    IpAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            'The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). ',
        }),
      ]),
    ),
    CustomerOwnedIpv4Pool: Type.Optional(
      Type.Intersect([
        CustomerOwnedIpv4PoolSchema,
        Type.Any({
          description:
            '[Application Load Balancers on Outposts] The ID of the customer-owned address pool (CoIP pool).',
        }),
      ]),
    ),
  },
  { ref: 'CreateLoadBalancerInput' },
)

export type CreateLoadBalancerInput = Static<typeof CreateLoadBalancerInputSchema>

export const CreateRuleInputSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      ListenerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ]),
    Conditions: Type.Intersect([
      RuleConditionListSchema,
      Type.Any({ description: 'The conditions.' }),
    ]),
    Priority: Type.Intersect([
      RulePrioritySchema,
      Type.Any({
        description:
          "The rule priority. A listener can't have multiple rules with the same priority.",
      }),
    ]),
    Actions: Type.Intersect([ActionsSchema, Type.Any({ description: 'The actions.' })]),
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'The tags to assign to the rule.' })]),
    ),
  },
  { ref: 'CreateRuleInput' },
)

export type CreateRuleInput = Static<typeof CreateRuleInputSchema>

export const CreateTargetGroupInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      TargetGroupNameSchema,
      Type.Any({
        description:
          '<p>The name of the target group.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, and must not begin or end with a hyphen.</p>',
      }),
    ]),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolEnumSchema,
        Type.Any({
          description:
            'The protocol to use for routing traffic to the targets. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, or TCP_UDP. For Gateway Load Balancers, the supported protocol is GENEVE. A TCP_UDP listener must be associated with a TCP_UDP target group. If the target is a Lambda function, this parameter does not apply.',
        }),
      ]),
    ),
    ProtocolVersion: Type.Optional(
      Type.Intersect([
        ProtocolVersionSchema,
        Type.Any({
          description:
            '[HTTP/HTTPS protocol] The protocol version. Specify <code>GRPC</code> to send requests to targets using gRPC. Specify <code>HTTP2</code> to send requests to targets using HTTP/2. The default is <code>HTTP1</code>, which sends requests to targets using HTTP/1.1.',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            'The port on which the targets receive traffic. This port is used unless you specify a port override when registering the target. If the target is a Lambda function, this parameter does not apply. If the protocol is GENEVE, the supported port is 6081.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({
          description:
            'The identifier of the virtual private cloud (VPC). If the target is a Lambda function, this parameter does not apply. Otherwise, this parameter is required.',
        }),
      ]),
    ),
    HealthCheckProtocol: Type.Optional(
      Type.Intersect([
        ProtocolEnumSchema,
        Type.Any({
          description:
            'The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
        }),
      ]),
    ),
    HealthCheckPort: Type.Optional(
      Type.Intersect([
        HealthCheckPortSchema,
        Type.Any({
          description:
            'The port the load balancer uses when performing health checks on targets. If the protocol is HTTP, HTTPS, TCP, TLS, UDP, or TCP_UDP, the default is <code>traffic-port</code>, which is the port on which each target receives traffic from the load balancer. If the protocol is GENEVE, the default is port 80.',
        }),
      ]),
    ),
    HealthCheckEnabled: Type.Optional(
      Type.Intersect([
        HealthCheckEnabledSchema,
        Type.Any({
          description:
            'Indicates whether health checks are enabled. If the target type is <code>lambda</code>, health checks are disabled by default but can be enabled. If the target type is <code>instance</code>, <code>ip</code>, or <code>alb</code>, health checks are always enabled and cannot be disabled.',
        }),
      ]),
    ),
    HealthCheckPath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            '<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>',
        }),
      ]),
    ),
    HealthCheckIntervalSeconds: Type.Optional(
      Type.Intersect([
        HealthCheckIntervalSecondsSchema,
        Type.Any({
          description:
            'The approximate amount of time, in seconds, between health checks of an individual target. The range is 5-300. If the target group protocol is TCP, TLS, UDP, TCP_UDP, HTTP or HTTPS, the default is 30 seconds. If the target group protocol is GENEVE, the default is 10 seconds. If the target type is <code>lambda</code>, the default is 35 seconds.',
        }),
      ]),
    ),
    HealthCheckTimeoutSeconds: Type.Optional(
      Type.Intersect([
        HealthCheckTimeoutSecondsSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, during which no response from a target means a failed health check. The range is 2–120 seconds. For target groups with a protocol of HTTP, the default is 6 seconds. For target groups with a protocol of TCP, TLS or HTTPS, the default is 10 seconds. For target groups with a protocol of GENEVE, the default is 5 seconds. If the target type is <code>lambda</code>, the default is 30 seconds.',
        }),
      ]),
    ),
    HealthyThresholdCount: Type.Optional(
      Type.Intersect([
        HealthCheckThresholdCountSchema,
        Type.Any({
          description:
            'The number of consecutive health check successes required before considering a target healthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 5. For target groups with a protocol of GENEVE, the default is 5. If the target type is <code>lambda</code>, the default is 5.',
        }),
      ]),
    ),
    UnhealthyThresholdCount: Type.Optional(
      Type.Intersect([
        HealthCheckThresholdCountSchema,
        Type.Any({
          description:
            'The number of consecutive health check failures required before considering a target unhealthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 2. For target groups with a protocol of GENEVE, the default is 2. If the target type is <code>lambda</code>, the default is 5.',
        }),
      ]),
    ),
    Matcher: Type.Optional(
      Type.Intersect([
        MatcherSchema,
        Type.Any({
          description:
            '[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.',
        }),
      ]),
    ),
    TargetType: Type.Optional(
      Type.Intersect([
        TargetTypeEnumSchema,
        Type.Any({
          description:
            "<p>The type of target that you must specify when registering targets with this target group. You can't specify targets for a target group using more than one target type.</p> <ul> <li> <p> <code>instance</code> - Register targets by instance ID. This is the default value.</p> </li> <li> <p> <code>ip</code> - Register targets by IP address. You can specify IP addresses from the subnets of the virtual private cloud (VPC) for the target group, the RFC 1918 range (10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16), and the RFC 6598 range (100.64.0.0/10). You can't specify publicly routable IP addresses.</p> </li> <li> <p> <code>lambda</code> - Register a single Lambda function as a target.</p> </li> <li> <p> <code>alb</code> - Register a single Application Load Balancer as a target.</p> </li> </ul>",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to assign to the target group.' }),
      ]),
    ),
    IpAddressType: Type.Optional(
      Type.Intersect([
        TargetGroupIpAddressTypeEnumSchema,
        Type.Any({
          description:
            'The type of IP address used for this target group. The possible values are <code>ipv4</code> and <code>ipv6</code>. This is an optional parameter. If not specified, the IP address type defaults to <code>ipv4</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTargetGroupInput' },
)

export type CreateTargetGroupInput = Static<typeof CreateTargetGroupInputSchema>

export const DeleteListenerInputSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      ListenerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ]),
  },
  { ref: 'DeleteListenerInput' },
)

export type DeleteListenerInput = Static<typeof DeleteListenerInputSchema>

export const DeleteLoadBalancerInputSchema = Type.Object(
  {
    LoadBalancerArn: Type.Intersect([
      LoadBalancerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ]),
  },
  { ref: 'DeleteLoadBalancerInput' },
)

export type DeleteLoadBalancerInput = Static<typeof DeleteLoadBalancerInputSchema>

export const DeleteRuleInputSchema = Type.Object(
  {
    RuleArn: Type.Intersect([
      RuleArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    ]),
  },
  { ref: 'DeleteRuleInput' },
)

export type DeleteRuleInput = Static<typeof DeleteRuleInputSchema>

export const DeleteTargetGroupInputSchema = Type.Object(
  {
    TargetGroupArn: Type.Intersect([
      TargetGroupArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ]),
  },
  { ref: 'DeleteTargetGroupInput' },
)

export type DeleteTargetGroupInput = Static<typeof DeleteTargetGroupInputSchema>

export const TargetDescriptionsSchema = Type.Array(TargetDescriptionSchema, {
  ref: 'TargetDescriptions',
})

export type TargetDescriptions = Static<typeof TargetDescriptionsSchema>

export const DeregisterTargetsInputSchema = Type.Object(
  {
    TargetGroupArn: Type.Intersect([
      TargetGroupArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ]),
    Targets: Type.Intersect([
      TargetDescriptionsSchema,
      Type.Any({
        description:
          'The targets. If you specified a port override when you registered a target, you must specify both the target ID and the port when you deregister it.',
      }),
    ]),
  },
  { ref: 'DeregisterTargetsInput' },
)

export type DeregisterTargetsInput = Static<typeof DeregisterTargetsInputSchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 1, maximum: 400 })

export type PageSize = Static<typeof PageSizeSchema>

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

export const DescribeListenerCertificatesInputSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      ListenerArnSchema,
      Type.Any({ description: 'The Amazon Resource Names (ARN) of the listener.' }),
    ]),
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
  { ref: 'DescribeListenerCertificatesInput' },
)

export type DescribeListenerCertificatesInput = Static<
  typeof DescribeListenerCertificatesInputSchema
>

export const ListenerArnsSchema = Type.Array(ListenerArnSchema, { ref: 'ListenerArns' })

export type ListenerArns = Static<typeof ListenerArnsSchema>

export const DescribeListenersInputSchema = Type.Object(
  {
    LoadBalancerArn: Type.Optional(
      Type.Intersect([
        LoadBalancerArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
      ]),
    ),
    ListenerArns: Type.Optional(
      Type.Intersect([
        ListenerArnsSchema,
        Type.Any({ description: 'The Amazon Resource Names (ARN) of the listeners.' }),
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
        Type.Any({ description: 'The maximum number of results to return with this call.' }),
      ]),
    ),
  },
  { ref: 'DescribeListenersInput' },
)

export type DescribeListenersInput = Static<typeof DescribeListenersInputSchema>

export const DescribeLoadBalancerAttributesInputSchema = Type.Object(
  {
    LoadBalancerArn: Type.Intersect([
      LoadBalancerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ]),
  },
  { ref: 'DescribeLoadBalancerAttributesInput' },
)

export type DescribeLoadBalancerAttributesInput = Static<
  typeof DescribeLoadBalancerAttributesInputSchema
>

export const LoadBalancerNamesSchema = Type.Array(LoadBalancerNameSchema, {
  ref: 'LoadBalancerNames',
})

export type LoadBalancerNames = Static<typeof LoadBalancerNamesSchema>

export const DescribeLoadBalancersInputSchema = Type.Object(
  {
    LoadBalancerArns: Type.Optional(
      Type.Intersect([
        LoadBalancerArnsSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARN) of the load balancers. You can specify up to 20 load balancers in a single call.',
        }),
      ]),
    ),
    Names: Type.Optional(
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
        Type.Any({ description: 'The maximum number of results to return with this call.' }),
      ]),
    ),
  },
  { ref: 'DescribeLoadBalancersInput' },
)

export type DescribeLoadBalancersInput = Static<typeof DescribeLoadBalancersInputSchema>

export const RuleArnsSchema = Type.Array(RuleArnSchema, { ref: 'RuleArns' })

export type RuleArns = Static<typeof RuleArnsSchema>

export const DescribeRulesInputSchema = Type.Object(
  {
    ListenerArn: Type.Optional(
      Type.Intersect([
        ListenerArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
      ]),
    ),
    RuleArns: Type.Optional(
      Type.Intersect([
        RuleArnsSchema,
        Type.Any({ description: 'The Amazon Resource Names (ARN) of the rules.' }),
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
        Type.Any({ description: 'The maximum number of results to return with this call.' }),
      ]),
    ),
  },
  { ref: 'DescribeRulesInput' },
)

export type DescribeRulesInput = Static<typeof DescribeRulesInputSchema>

export const SslPolicyNamesSchema = Type.Array(SslPolicyNameSchema, { ref: 'SslPolicyNames' })

export type SslPolicyNames = Static<typeof SslPolicyNamesSchema>

export const DescribeSSLPoliciesInputSchema = Type.Object(
  {
    Names: Type.Optional(
      Type.Intersect([
        SslPolicyNamesSchema,
        Type.Any({ description: 'The names of the policies.' }),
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
        Type.Any({ description: 'The maximum number of results to return with this call.' }),
      ]),
    ),
    LoadBalancerType: Type.Optional(
      Type.Intersect([
        LoadBalancerTypeEnumSchema,
        Type.Any({
          description:
            ' The type of load balancer. The default lists the SSL policies for all load balancers.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSSLPoliciesInput' },
)

export type DescribeSSLPoliciesInput = Static<typeof DescribeSSLPoliciesInputSchema>

export const DescribeTagsInputSchema = Type.Object(
  {
    ResourceArns: Type.Intersect([
      ResourceArnsSchema,
      Type.Any({
        description:
          'The Amazon Resource Names (ARN) of the resources. You can specify up to 20 resources in a single call.',
      }),
    ]),
  },
  { ref: 'DescribeTagsInput' },
)

export type DescribeTagsInput = Static<typeof DescribeTagsInputSchema>

export const DescribeTargetGroupAttributesInputSchema = Type.Object(
  {
    TargetGroupArn: Type.Intersect([
      TargetGroupArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ]),
  },
  { ref: 'DescribeTargetGroupAttributesInput' },
)

export type DescribeTargetGroupAttributesInput = Static<
  typeof DescribeTargetGroupAttributesInputSchema
>

export const TargetGroupArnsSchema = Type.Array(TargetGroupArnSchema, { ref: 'TargetGroupArns' })

export type TargetGroupArns = Static<typeof TargetGroupArnsSchema>

export const TargetGroupNamesSchema = Type.Array(TargetGroupNameSchema, { ref: 'TargetGroupNames' })

export type TargetGroupNames = Static<typeof TargetGroupNamesSchema>

export const DescribeTargetGroupsInputSchema = Type.Object(
  {
    LoadBalancerArn: Type.Optional(
      Type.Intersect([
        LoadBalancerArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
      ]),
    ),
    TargetGroupArns: Type.Optional(
      Type.Intersect([
        TargetGroupArnsSchema,
        Type.Any({ description: 'The Amazon Resource Names (ARN) of the target groups.' }),
      ]),
    ),
    Names: Type.Optional(
      Type.Intersect([
        TargetGroupNamesSchema,
        Type.Any({ description: 'The names of the target groups.' }),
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
        Type.Any({ description: 'The maximum number of results to return with this call.' }),
      ]),
    ),
  },
  { ref: 'DescribeTargetGroupsInput' },
)

export type DescribeTargetGroupsInput = Static<typeof DescribeTargetGroupsInputSchema>

export const DescribeTargetHealthInputSchema = Type.Object(
  {
    TargetGroupArn: Type.Intersect([
      TargetGroupArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ]),
    Targets: Type.Optional(
      Type.Intersect([TargetDescriptionsSchema, Type.Any({ description: 'The targets.' })]),
    ),
  },
  { ref: 'DescribeTargetHealthInput' },
)

export type DescribeTargetHealthInput = Static<typeof DescribeTargetHealthInputSchema>

export const ModifyListenerInputSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      ListenerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ]),
    Port: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            'The port for connections from clients to the load balancer. You cannot specify a port for a Gateway Load Balancer.',
        }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolEnumSchema,
        Type.Any({
          description:
            'The protocol for connections from clients to the load balancer. Application Load Balancers support the HTTP and HTTPS protocols. Network Load Balancers support the TCP, TLS, UDP, and TCP_UDP protocols. You can’t change the protocol to UDP or TCP_UDP if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.',
        }),
      ]),
    ),
    SslPolicy: Type.Optional(
      Type.Intersect([
        SslPolicyNameSchema,
        Type.Any({
          description:
            '<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
        }),
      ]),
    ),
    Certificates: Type.Optional(
      Type.Intersect([
        CertificateListSchema,
        Type.Any({
          description:
            '[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
        }),
      ]),
    ),
    DefaultActions: Type.Optional(
      Type.Intersect([
        ActionsSchema,
        Type.Any({ description: 'The actions for the default rule.' }),
      ]),
    ),
    AlpnPolicy: Type.Optional(
      Type.Intersect([
        AlpnPolicyNameSchema,
        Type.Any({
          description:
            '<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ModifyListenerInput' },
)

export type ModifyListenerInput = Static<typeof ModifyListenerInputSchema>

export const ModifyLoadBalancerAttributesInputSchema = Type.Object(
  {
    LoadBalancerArn: Type.Intersect([
      LoadBalancerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ]),
    Attributes: Type.Intersect([
      LoadBalancerAttributesSchema,
      Type.Any({ description: 'The load balancer attributes.' }),
    ]),
  },
  { ref: 'ModifyLoadBalancerAttributesInput' },
)

export type ModifyLoadBalancerAttributesInput = Static<
  typeof ModifyLoadBalancerAttributesInputSchema
>

export const ModifyRuleInputSchema = Type.Object(
  {
    RuleArn: Type.Intersect([
      RuleArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    ]),
    Conditions: Type.Optional(
      Type.Intersect([RuleConditionListSchema, Type.Any({ description: 'The conditions.' })]),
    ),
    Actions: Type.Optional(
      Type.Intersect([ActionsSchema, Type.Any({ description: 'The actions.' })]),
    ),
  },
  { ref: 'ModifyRuleInput' },
)

export type ModifyRuleInput = Static<typeof ModifyRuleInputSchema>

export const ModifyTargetGroupAttributesInputSchema = Type.Object(
  {
    TargetGroupArn: Type.Intersect([
      TargetGroupArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ]),
    Attributes: Type.Intersect([
      TargetGroupAttributesSchema,
      Type.Any({ description: 'The attributes.' }),
    ]),
  },
  { ref: 'ModifyTargetGroupAttributesInput' },
)

export type ModifyTargetGroupAttributesInput = Static<typeof ModifyTargetGroupAttributesInputSchema>

export const ModifyTargetGroupInputSchema = Type.Object(
  {
    TargetGroupArn: Type.Intersect([
      TargetGroupArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ]),
    HealthCheckProtocol: Type.Optional(
      Type.Intersect([
        ProtocolEnumSchema,
        Type.Any({
          description:
            'The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. It is supported for health checks only if the protocol of the target group is TCP, TLS, UDP, or TCP_UDP. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
        }),
      ]),
    ),
    HealthCheckPort: Type.Optional(
      Type.Intersect([
        HealthCheckPortSchema,
        Type.Any({
          description: 'The port the load balancer uses when performing health checks on targets.',
        }),
      ]),
    ),
    HealthCheckPath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            '<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>',
        }),
      ]),
    ),
    HealthCheckEnabled: Type.Optional(
      Type.Intersect([
        HealthCheckEnabledSchema,
        Type.Any({ description: 'Indicates whether health checks are enabled.' }),
      ]),
    ),
    HealthCheckIntervalSeconds: Type.Optional(
      Type.Intersect([
        HealthCheckIntervalSecondsSchema,
        Type.Any({
          description:
            'The approximate amount of time, in seconds, between health checks of an individual target.',
        }),
      ]),
    ),
    HealthCheckTimeoutSeconds: Type.Optional(
      Type.Intersect([
        HealthCheckTimeoutSecondsSchema,
        Type.Any({
          description:
            '[HTTP/HTTPS health checks] The amount of time, in seconds, during which no response means a failed health check.',
        }),
      ]),
    ),
    HealthyThresholdCount: Type.Optional(
      Type.Intersect([
        HealthCheckThresholdCountSchema,
        Type.Any({
          description:
            'The number of consecutive health checks successes required before considering an unhealthy target healthy.',
        }),
      ]),
    ),
    UnhealthyThresholdCount: Type.Optional(
      Type.Intersect([
        HealthCheckThresholdCountSchema,
        Type.Any({
          description:
            'The number of consecutive health check failures required before considering the target unhealthy.',
        }),
      ]),
    ),
    Matcher: Type.Optional(
      Type.Intersect([
        MatcherSchema,
        Type.Any({
          description:
            '[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.',
        }),
      ]),
    ),
  },
  { ref: 'ModifyTargetGroupInput' },
)

export type ModifyTargetGroupInput = Static<typeof ModifyTargetGroupInputSchema>

export const RegisterTargetsInputSchema = Type.Object(
  {
    TargetGroupArn: Type.Intersect([
      TargetGroupArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ]),
    Targets: Type.Intersect([TargetDescriptionsSchema, Type.Any({ description: 'The targets.' })]),
  },
  { ref: 'RegisterTargetsInput' },
)

export type RegisterTargetsInput = Static<typeof RegisterTargetsInputSchema>

export const RemoveListenerCertificatesInputSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      ListenerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ]),
    Certificates: Type.Intersect([
      CertificateListSchema,
      Type.Any({
        description:
          'The certificate to remove. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
      }),
    ]),
  },
  { ref: 'RemoveListenerCertificatesInput' },
)

export type RemoveListenerCertificatesInput = Static<typeof RemoveListenerCertificatesInputSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const RemoveTagsInputSchema = Type.Object(
  {
    ResourceArns: Type.Intersect([
      ResourceArnsSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({ description: 'The tag keys for the tags to remove.' }),
    ]),
  },
  { ref: 'RemoveTagsInput' },
)

export type RemoveTagsInput = Static<typeof RemoveTagsInputSchema>

export const RulePriorityListSchema = Type.Array(RulePriorityPairSchema, {
  ref: 'RulePriorityList',
})

export type RulePriorityList = Static<typeof RulePriorityListSchema>

export const SetIpAddressTypeInputSchema = Type.Object(
  {
    LoadBalancerArn: Type.Intersect([
      LoadBalancerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ]),
    IpAddressType: Type.Intersect([
      IpAddressTypeSchema,
      Type.Any({
        description:
          'The IP address type. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener.',
      }),
    ]),
  },
  { ref: 'SetIpAddressTypeInput' },
)

export type SetIpAddressTypeInput = Static<typeof SetIpAddressTypeInputSchema>

export const SetRulePrioritiesInputSchema = Type.Object(
  {
    RulePriorities: Type.Intersect([
      RulePriorityListSchema,
      Type.Any({ description: 'The rule priorities.' }),
    ]),
  },
  { ref: 'SetRulePrioritiesInput' },
)

export type SetRulePrioritiesInput = Static<typeof SetRulePrioritiesInputSchema>

export const SetSecurityGroupsInputSchema = Type.Object(
  {
    LoadBalancerArn: Type.Intersect([
      LoadBalancerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ]),
    SecurityGroups: Type.Intersect([
      SecurityGroupsSchema,
      Type.Any({ description: 'The IDs of the security groups.' }),
    ]),
  },
  { ref: 'SetSecurityGroupsInput' },
)

export type SetSecurityGroupsInput = Static<typeof SetSecurityGroupsInputSchema>

export const SetSubnetsInputSchema = Type.Object(
  {
    LoadBalancerArn: Type.Intersect([
      LoadBalancerArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ]),
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetsSchema,
        Type.Any({
          description:
            '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p>',
        }),
      ]),
    ),
    SubnetMappings: Type.Optional(
      Type.Intersect([
        SubnetMappingsSchema,
        Type.Any({
          description:
            '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p>',
        }),
      ]),
    ),
    IpAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            '[Network Load Balancers] The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener. .',
        }),
      ]),
    ),
  },
  { ref: 'SetSubnetsInput' },
)

export type SetSubnetsInput = Static<typeof SetSubnetsInputSchema>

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
