import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CertificateArnSchema = z.string().meta({ ref: 'CertificateArn' })

export type CertificateArn = z.infer<typeof CertificateArnSchema>

export const DefaultSchema = z.boolean().meta({ ref: 'Default' })

export type Default = z.infer<typeof DefaultSchema>

export const CertificateSchema = z
  .object({
    CertificateArn: z
      .intersection(
        CertificateArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the certificate.' }),
      )
      .exactOptional(),
    IsDefault: z
      .intersection(
        DefaultSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an SSL server certificate.' })
  .meta({ ref: 'Certificate' })

export type Certificate = z.infer<typeof CertificateSchema>

export const CertificateListSchema = z.array(CertificateSchema).meta({ ref: 'CertificateList' })

export type CertificateList = z.infer<typeof CertificateListSchema>

export const AddListenerCertificatesOutputSchema = z
  .object({
    Certificates: z
      .intersection(
        CertificateListSchema,
        z
          .any()
          .meta({ description: 'Information about the certificates in the certificate list.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AddListenerCertificatesOutput' })

export type AddListenerCertificatesOutput = z.infer<typeof AddListenerCertificatesOutputSchema>

export const ListenerNotFoundExceptionSchema = z.any().meta({ ref: 'ListenerNotFoundException' })

export type ListenerNotFoundException = z.infer<typeof ListenerNotFoundExceptionSchema>

export const TooManyCertificatesExceptionSchema = z
  .any()
  .meta({ ref: 'TooManyCertificatesException' })

export type TooManyCertificatesException = z.infer<typeof TooManyCertificatesExceptionSchema>

export const CertificateNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'CertificateNotFoundException' })

export type CertificateNotFoundException = z.infer<typeof CertificateNotFoundExceptionSchema>

export const AddTagsOutputSchema = z.object({}).meta({ ref: 'AddTagsOutput' })

export type AddTagsOutput = z.infer<typeof AddTagsOutputSchema>

export const ResourceArnSchema = z.string().meta({ ref: 'ResourceArn' })

export type ResourceArn = z.infer<typeof ResourceArnSchema>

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

export const DuplicateTagKeysExceptionSchema = z.any().meta({ ref: 'DuplicateTagKeysException' })

export type DuplicateTagKeysException = z.infer<typeof DuplicateTagKeysExceptionSchema>

export const TooManyTagsExceptionSchema = z.any().meta({ ref: 'TooManyTagsException' })

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const LoadBalancerNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'LoadBalancerNotFoundException' })

export type LoadBalancerNotFoundException = z.infer<typeof LoadBalancerNotFoundExceptionSchema>

export const TargetGroupNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'TargetGroupNotFoundException' })

export type TargetGroupNotFoundException = z.infer<typeof TargetGroupNotFoundExceptionSchema>

export const RuleNotFoundExceptionSchema = z.any().meta({ ref: 'RuleNotFoundException' })

export type RuleNotFoundException = z.infer<typeof RuleNotFoundExceptionSchema>

export const ListenerArnSchema = z.string().meta({ ref: 'ListenerArn' })

export type ListenerArn = z.infer<typeof ListenerArnSchema>

export const LoadBalancerArnSchema = z.string().meta({ ref: 'LoadBalancerArn' })

export type LoadBalancerArn = z.infer<typeof LoadBalancerArnSchema>

export const PortSchema = z.int().min(1).max(65535).meta({ ref: 'Port' })

export type Port = z.infer<typeof PortSchema>

export const ProtocolEnumSchema = z
  .enum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'])
  .meta({ ref: 'ProtocolEnum' })

export type ProtocolEnum = z.infer<typeof ProtocolEnumSchema>

export const SslPolicyNameSchema = z.string().meta({ ref: 'SslPolicyName' })

export type SslPolicyName = z.infer<typeof SslPolicyNameSchema>

export const ActionTypeEnumSchema = z
  .enum(['forward', 'authenticate-oidc', 'authenticate-cognito', 'redirect', 'fixed-response'])
  .meta({ ref: 'ActionTypeEnum' })

export type ActionTypeEnum = z.infer<typeof ActionTypeEnumSchema>

export const TargetGroupArnSchema = z.string().meta({ ref: 'TargetGroupArn' })

export type TargetGroupArn = z.infer<typeof TargetGroupArnSchema>

export const AuthenticateOidcActionIssuerSchema = z
  .string()
  .meta({ ref: 'AuthenticateOidcActionIssuer' })

export type AuthenticateOidcActionIssuer = z.infer<typeof AuthenticateOidcActionIssuerSchema>

export const AuthenticateOidcActionAuthorizationEndpointSchema = z
  .string()
  .meta({ ref: 'AuthenticateOidcActionAuthorizationEndpoint' })

export type AuthenticateOidcActionAuthorizationEndpoint = z.infer<
  typeof AuthenticateOidcActionAuthorizationEndpointSchema
>

export const AuthenticateOidcActionTokenEndpointSchema = z
  .string()
  .meta({ ref: 'AuthenticateOidcActionTokenEndpoint' })

export type AuthenticateOidcActionTokenEndpoint = z.infer<
  typeof AuthenticateOidcActionTokenEndpointSchema
>

export const AuthenticateOidcActionUserInfoEndpointSchema = z
  .string()
  .meta({ ref: 'AuthenticateOidcActionUserInfoEndpoint' })

export type AuthenticateOidcActionUserInfoEndpoint = z.infer<
  typeof AuthenticateOidcActionUserInfoEndpointSchema
>

export const AuthenticateOidcActionClientIdSchema = z
  .string()
  .meta({ ref: 'AuthenticateOidcActionClientId' })

export type AuthenticateOidcActionClientId = z.infer<typeof AuthenticateOidcActionClientIdSchema>

export const AuthenticateOidcActionClientSecretSchema = z
  .string()
  .meta({ ref: 'AuthenticateOidcActionClientSecret' })

export type AuthenticateOidcActionClientSecret = z.infer<
  typeof AuthenticateOidcActionClientSecretSchema
>

export const AuthenticateOidcActionSessionCookieNameSchema = z
  .string()
  .meta({ ref: 'AuthenticateOidcActionSessionCookieName' })

export type AuthenticateOidcActionSessionCookieName = z.infer<
  typeof AuthenticateOidcActionSessionCookieNameSchema
>

export const AuthenticateOidcActionScopeSchema = z
  .string()
  .meta({ ref: 'AuthenticateOidcActionScope' })

export type AuthenticateOidcActionScope = z.infer<typeof AuthenticateOidcActionScopeSchema>

export const AuthenticateOidcActionSessionTimeoutSchema = z
  .int()
  .meta({ ref: 'AuthenticateOidcActionSessionTimeout' })

export type AuthenticateOidcActionSessionTimeout = z.infer<
  typeof AuthenticateOidcActionSessionTimeoutSchema
>

export const AuthenticateOidcActionAuthenticationRequestParamValueSchema = z
  .string()
  .meta({ ref: 'AuthenticateOidcActionAuthenticationRequestParamValue' })

export type AuthenticateOidcActionAuthenticationRequestParamValue = z.infer<
  typeof AuthenticateOidcActionAuthenticationRequestParamValueSchema
>

export const AuthenticateOidcActionAuthenticationRequestExtraParamsSchema = z
  .record(z.string(), AuthenticateOidcActionAuthenticationRequestParamValueSchema)
  .meta({ ref: 'AuthenticateOidcActionAuthenticationRequestExtraParams' })

export type AuthenticateOidcActionAuthenticationRequestExtraParams = z.infer<
  typeof AuthenticateOidcActionAuthenticationRequestExtraParamsSchema
>

export const AuthenticateOidcActionConditionalBehaviorEnumSchema = z
  .enum(['deny', 'allow', 'authenticate'])
  .meta({ ref: 'AuthenticateOidcActionConditionalBehaviorEnum' })

export type AuthenticateOidcActionConditionalBehaviorEnum = z.infer<
  typeof AuthenticateOidcActionConditionalBehaviorEnumSchema
>

export const AuthenticateOidcActionUseExistingClientSecretSchema = z
  .boolean()
  .meta({ ref: 'AuthenticateOidcActionUseExistingClientSecret' })

export type AuthenticateOidcActionUseExistingClientSecret = z.infer<
  typeof AuthenticateOidcActionUseExistingClientSecretSchema
>

export const AuthenticateOidcActionConfigSchema = z
  .object({
    Issuer: z.intersection(
      AuthenticateOidcActionIssuerSchema,
      z
        .any()
        .meta({
          description:
            'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
        }),
    ),
    AuthorizationEndpoint: z.intersection(
      AuthenticateOidcActionAuthorizationEndpointSchema,
      z
        .any()
        .meta({
          description:
            'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
        }),
    ),
    TokenEndpoint: z.intersection(
      AuthenticateOidcActionTokenEndpointSchema,
      z
        .any()
        .meta({
          description:
            'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
        }),
    ),
    UserInfoEndpoint: z.intersection(
      AuthenticateOidcActionUserInfoEndpointSchema,
      z
        .any()
        .meta({
          description:
            'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
        }),
    ),
    ClientId: z.intersection(
      AuthenticateOidcActionClientIdSchema,
      z.any().meta({ description: 'The OAuth 2.0 client identifier.' }),
    ),
    ClientSecret: z
      .intersection(
        AuthenticateOidcActionClientSecretSchema,
        z
          .any()
          .meta({
            description:
              'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
          }),
      )
      .exactOptional(),
    SessionCookieName: z
      .intersection(
        AuthenticateOidcActionSessionCookieNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
          }),
      )
      .exactOptional(),
    Scope: z
      .intersection(
        AuthenticateOidcActionScopeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
          }),
      )
      .exactOptional(),
    SessionTimeout: z
      .intersection(
        AuthenticateOidcActionSessionTimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
          }),
      )
      .exactOptional(),
    AuthenticationRequestExtraParams: z
      .intersection(
        AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
        z
          .any()
          .meta({
            description:
              'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
          }),
      )
      .exactOptional(),
    OnUnauthenticatedRequest: z
      .intersection(
        AuthenticateOidcActionConditionalBehaviorEnumSchema,
        z
          .any()
          .meta({
            description:
              '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    UseExistingClientSecret: z
      .intersection(
        AuthenticateOidcActionUseExistingClientSecretSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
  })
  .meta({ ref: 'AuthenticateOidcActionConfig' })

export type AuthenticateOidcActionConfig = z.infer<typeof AuthenticateOidcActionConfigSchema>

export const AuthenticateCognitoActionUserPoolArnSchema = z
  .string()
  .meta({ ref: 'AuthenticateCognitoActionUserPoolArn' })

export type AuthenticateCognitoActionUserPoolArn = z.infer<
  typeof AuthenticateCognitoActionUserPoolArnSchema
>

export const AuthenticateCognitoActionUserPoolClientIdSchema = z
  .string()
  .meta({ ref: 'AuthenticateCognitoActionUserPoolClientId' })

export type AuthenticateCognitoActionUserPoolClientId = z.infer<
  typeof AuthenticateCognitoActionUserPoolClientIdSchema
>

export const AuthenticateCognitoActionUserPoolDomainSchema = z
  .string()
  .meta({ ref: 'AuthenticateCognitoActionUserPoolDomain' })

export type AuthenticateCognitoActionUserPoolDomain = z.infer<
  typeof AuthenticateCognitoActionUserPoolDomainSchema
>

export const AuthenticateCognitoActionSessionCookieNameSchema = z
  .string()
  .meta({ ref: 'AuthenticateCognitoActionSessionCookieName' })

export type AuthenticateCognitoActionSessionCookieName = z.infer<
  typeof AuthenticateCognitoActionSessionCookieNameSchema
>

export const AuthenticateCognitoActionScopeSchema = z
  .string()
  .meta({ ref: 'AuthenticateCognitoActionScope' })

export type AuthenticateCognitoActionScope = z.infer<typeof AuthenticateCognitoActionScopeSchema>

export const AuthenticateCognitoActionSessionTimeoutSchema = z
  .int()
  .meta({ ref: 'AuthenticateCognitoActionSessionTimeout' })

export type AuthenticateCognitoActionSessionTimeout = z.infer<
  typeof AuthenticateCognitoActionSessionTimeoutSchema
>

export const AuthenticateCognitoActionAuthenticationRequestParamValueSchema = z
  .string()
  .meta({ ref: 'AuthenticateCognitoActionAuthenticationRequestParamValue' })

export type AuthenticateCognitoActionAuthenticationRequestParamValue = z.infer<
  typeof AuthenticateCognitoActionAuthenticationRequestParamValueSchema
>

export const AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema = z
  .record(z.string(), AuthenticateCognitoActionAuthenticationRequestParamValueSchema)
  .meta({ ref: 'AuthenticateCognitoActionAuthenticationRequestExtraParams' })

export type AuthenticateCognitoActionAuthenticationRequestExtraParams = z.infer<
  typeof AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema
>

export const AuthenticateCognitoActionConditionalBehaviorEnumSchema = z
  .enum(['deny', 'allow', 'authenticate'])
  .meta({ ref: 'AuthenticateCognitoActionConditionalBehaviorEnum' })

export type AuthenticateCognitoActionConditionalBehaviorEnum = z.infer<
  typeof AuthenticateCognitoActionConditionalBehaviorEnumSchema
>

export const AuthenticateCognitoActionConfigSchema = z
  .object({
    UserPoolArn: z.intersection(
      AuthenticateCognitoActionUserPoolArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.' }),
    ),
    UserPoolClientId: z.intersection(
      AuthenticateCognitoActionUserPoolClientIdSchema,
      z.any().meta({ description: 'The ID of the Amazon Cognito user pool client.' }),
    ),
    UserPoolDomain: z.intersection(
      AuthenticateCognitoActionUserPoolDomainSchema,
      z
        .any()
        .meta({
          description:
            'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
        }),
    ),
    SessionCookieName: z
      .intersection(
        AuthenticateCognitoActionSessionCookieNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
          }),
      )
      .exactOptional(),
    Scope: z
      .intersection(
        AuthenticateCognitoActionScopeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
          }),
      )
      .exactOptional(),
    SessionTimeout: z
      .intersection(
        AuthenticateCognitoActionSessionTimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
          }),
      )
      .exactOptional(),
    AuthenticationRequestExtraParams: z
      .intersection(
        AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
        z
          .any()
          .meta({
            description:
              'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
          }),
      )
      .exactOptional(),
    OnUnauthenticatedRequest: z
      .intersection(
        AuthenticateCognitoActionConditionalBehaviorEnumSchema,
        z
          .any()
          .meta({
            description:
              '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
  })
  .meta({ ref: 'AuthenticateCognitoActionConfig' })

export type AuthenticateCognitoActionConfig = z.infer<typeof AuthenticateCognitoActionConfigSchema>

export const ActionOrderSchema = z.int().min(1).max(50000).meta({ ref: 'ActionOrder' })

export type ActionOrder = z.infer<typeof ActionOrderSchema>

export const RedirectActionProtocolSchema = z
  .string()
  .regex(/^(HTTPS?|#\{protocol\})$/)
  .meta({ ref: 'RedirectActionProtocol' })

export type RedirectActionProtocol = z.infer<typeof RedirectActionProtocolSchema>

export const RedirectActionPortSchema = z.string().meta({ ref: 'RedirectActionPort' })

export type RedirectActionPort = z.infer<typeof RedirectActionPortSchema>

export const RedirectActionHostSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ ref: 'RedirectActionHost' })

export type RedirectActionHost = z.infer<typeof RedirectActionHostSchema>

export const RedirectActionPathSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ ref: 'RedirectActionPath' })

export type RedirectActionPath = z.infer<typeof RedirectActionPathSchema>

export const RedirectActionQuerySchema = z
  .string()
  .min(0)
  .max(128)
  .meta({ ref: 'RedirectActionQuery' })

export type RedirectActionQuery = z.infer<typeof RedirectActionQuerySchema>

export const RedirectActionStatusCodeEnumSchema = z
  .enum(['HTTP_301', 'HTTP_302'])
  .meta({ ref: 'RedirectActionStatusCodeEnum' })

export type RedirectActionStatusCodeEnum = z.infer<typeof RedirectActionStatusCodeEnumSchema>

export const RedirectActionConfigSchema = z
  .object({
    Protocol: z
      .intersection(
        RedirectActionProtocolSchema,
        z
          .any()
          .meta({
            description:
              'The protocol. You can specify HTTP, HTTPS, or #{protocol}. You can redirect HTTP to HTTP, HTTP to HTTPS, and HTTPS to HTTPS. You cannot redirect HTTPS to HTTP.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        RedirectActionPortSchema,
        z
          .any()
          .meta({ description: 'The port. You can specify a value from 1 to 65535 or #{port}.' }),
      )
      .exactOptional(),
    Host: z
      .intersection(
        RedirectActionHostSchema,
        z
          .any()
          .meta({
            description:
              'The hostname. This component is not percent-encoded. The hostname can contain #{host}.',
          }),
      )
      .exactOptional(),
    Path: z
      .intersection(
        RedirectActionPathSchema,
        z
          .any()
          .meta({
            description:
              'The absolute path, starting with the leading "/". This component is not percent-encoded. The path can contain #{host}, #{path}, and #{port}.',
          }),
      )
      .exactOptional(),
    Query: z
      .intersection(
        RedirectActionQuerySchema,
        z
          .any()
          .meta({
            description:
              'The query parameters, URL-encoded when necessary, but not percent-encoded. Do not include the leading "?", as it is automatically added. You can specify any of the reserved keywords.',
          }),
      )
      .exactOptional(),
    StatusCode: z.intersection(
      RedirectActionStatusCodeEnumSchema,
      z
        .any()
        .meta({
          description:
            'The HTTP redirect code. The redirect is either permanent (HTTP 301) or temporary (HTTP 302).',
        }),
    ),
  })
  .meta({
    description:
      '<p>Information about a redirect action.</p> <p>A URI consists of the following components: protocol://hostname:port/path?query. You must modify at least one of the following components to avoid a redirect loop: protocol, hostname, port, or path. Any components that you do not modify retain their original values.</p> <p>You can reuse URI components using the following reserved keywords:</p> <ul> <li> <p>#{protocol}</p> </li> <li> <p>#{host}</p> </li> <li> <p>#{port}</p> </li> <li> <p>#{path} (the leading "/" is removed)</p> </li> <li> <p>#{query}</p> </li> </ul> <p>For example, you can change the path to "/new/#{path}", the hostname to "example.#{host}", or the query to "#{query}&amp;value=xyz".</p>',
  })
  .meta({ ref: 'RedirectActionConfig' })

export type RedirectActionConfig = z.infer<typeof RedirectActionConfigSchema>

export const FixedResponseActionMessageSchema = z
  .string()
  .min(0)
  .max(1024)
  .meta({ ref: 'FixedResponseActionMessage' })

export type FixedResponseActionMessage = z.infer<typeof FixedResponseActionMessageSchema>

export const FixedResponseActionStatusCodeSchema = z
  .string()
  .regex(/^(2|4|5)\d\d$/)
  .meta({ ref: 'FixedResponseActionStatusCode' })

export type FixedResponseActionStatusCode = z.infer<typeof FixedResponseActionStatusCodeSchema>

export const FixedResponseActionContentTypeSchema = z
  .string()
  .min(0)
  .max(32)
  .meta({ ref: 'FixedResponseActionContentType' })

export type FixedResponseActionContentType = z.infer<typeof FixedResponseActionContentTypeSchema>

export const FixedResponseActionConfigSchema = z
  .object({
    MessageBody: z
      .intersection(FixedResponseActionMessageSchema, z.any().meta({ description: 'The message.' }))
      .exactOptional(),
    StatusCode: z.intersection(
      FixedResponseActionStatusCodeSchema,
      z.any().meta({ description: 'The HTTP response code (2XX, 4XX, or 5XX).' }),
    ),
    ContentType: z
      .intersection(
        FixedResponseActionContentTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The content type.</p> <p>Valid Values: text/plain | text/css | text/html | application/javascript | application/json</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an action that returns a custom HTTP response.' })
  .meta({ ref: 'FixedResponseActionConfig' })

export type FixedResponseActionConfig = z.infer<typeof FixedResponseActionConfigSchema>

export const TargetGroupWeightSchema = z.int().meta({ ref: 'TargetGroupWeight' })

export type TargetGroupWeight = z.infer<typeof TargetGroupWeightSchema>

export const TargetGroupTupleSchema = z
  .object({
    TargetGroupArn: z
      .intersection(
        TargetGroupArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
      )
      .exactOptional(),
    Weight: z
      .intersection(
        TargetGroupWeightSchema,
        z.any().meta({ description: 'The weight. The range is 0 to 999.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about how traffic will be distributed between multiple target groups in a forward rule.',
  })
  .meta({ ref: 'TargetGroupTuple' })

export type TargetGroupTuple = z.infer<typeof TargetGroupTupleSchema>

export const TargetGroupListSchema = z
  .array(TargetGroupTupleSchema)
  .meta({ ref: 'TargetGroupList' })

export type TargetGroupList = z.infer<typeof TargetGroupListSchema>

export const TargetGroupStickinessEnabledSchema = z
  .boolean()
  .meta({ ref: 'TargetGroupStickinessEnabled' })

export type TargetGroupStickinessEnabled = z.infer<typeof TargetGroupStickinessEnabledSchema>

export const TargetGroupStickinessDurationSecondsSchema = z
  .int()
  .meta({ ref: 'TargetGroupStickinessDurationSeconds' })

export type TargetGroupStickinessDurationSeconds = z.infer<
  typeof TargetGroupStickinessDurationSecondsSchema
>

export const TargetGroupStickinessConfigSchema = z
  .object({
    Enabled: z
      .intersection(
        TargetGroupStickinessEnabledSchema,
        z.any().meta({ description: 'Indicates whether target group stickiness is enabled.' }),
      )
      .exactOptional(),
    DurationSeconds: z
      .intersection(
        TargetGroupStickinessDurationSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the target group stickiness for a rule.' })
  .meta({ ref: 'TargetGroupStickinessConfig' })

export type TargetGroupStickinessConfig = z.infer<typeof TargetGroupStickinessConfigSchema>

export const ForwardActionConfigSchema = z
  .object({
    TargetGroups: z
      .intersection(
        TargetGroupListSchema,
        z
          .any()
          .meta({
            description:
              'The target groups. For Network Load Balancers, you can specify a single target group.',
          }),
      )
      .exactOptional(),
    TargetGroupStickinessConfig: z
      .intersection(
        TargetGroupStickinessConfigSchema,
        z.any().meta({ description: 'The target group stickiness for the rule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a forward action.' })
  .meta({ ref: 'ForwardActionConfig' })

export type ForwardActionConfig = z.infer<typeof ForwardActionConfigSchema>

export const ActionSchema = z
  .object({
    Type: z.intersection(
      ActionTypeEnumSchema,
      z.any().meta({ description: 'The type of action.' }),
    ),
    TargetGroupArn: z
      .intersection(
        TargetGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
          }),
      )
      .exactOptional(),
    AuthenticateOidcConfig: z
      .intersection(
        AuthenticateOidcActionConfigSchema,
        z
          .any()
          .meta({
            description:
              '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
          }),
      )
      .exactOptional(),
    AuthenticateCognitoConfig: z
      .intersection(
        AuthenticateCognitoActionConfigSchema,
        z
          .any()
          .meta({
            description:
              '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
          }),
      )
      .exactOptional(),
    Order: z
      .intersection(
        ActionOrderSchema,
        z
          .any()
          .meta({
            description:
              'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
          }),
      )
      .exactOptional(),
    RedirectConfig: z
      .intersection(
        RedirectActionConfigSchema,
        z
          .any()
          .meta({
            description:
              '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
          }),
      )
      .exactOptional(),
    FixedResponseConfig: z
      .intersection(
        FixedResponseActionConfigSchema,
        z
          .any()
          .meta({
            description:
              '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
          }),
      )
      .exactOptional(),
    ForwardConfig: z
      .intersection(
        ForwardActionConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
  })
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const ActionsSchema = z.array(ActionSchema).meta({ ref: 'Actions' })

export type Actions = z.infer<typeof ActionsSchema>

export const AlpnPolicyValueSchema = z.string().meta({ ref: 'AlpnPolicyValue' })

export type AlpnPolicyValue = z.infer<typeof AlpnPolicyValueSchema>

export const AlpnPolicyNameSchema = z.array(AlpnPolicyValueSchema).meta({ ref: 'AlpnPolicyName' })

export type AlpnPolicyName = z.infer<typeof AlpnPolicyNameSchema>

export const ListenerSchema = z
  .object({
    ListenerArn: z
      .intersection(
        ListenerArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
      )
      .exactOptional(),
    LoadBalancerArn: z
      .intersection(
        LoadBalancerArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortSchema,
        z.any().meta({ description: 'The port on which the load balancer is listening.' }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        ProtocolEnumSchema,
        z
          .any()
          .meta({ description: 'The protocol for connections from clients to the load balancer.' }),
      )
      .exactOptional(),
    Certificates: z
      .intersection(
        CertificateListSchema,
        z
          .any()
          .meta({
            description: '[HTTPS or TLS listener] The default certificate for the listener.',
          }),
      )
      .exactOptional(),
    SslPolicy: z
      .intersection(
        SslPolicyNameSchema,
        z
          .any()
          .meta({
            description:
              '[HTTPS or TLS listener] The security policy that defines which protocols and ciphers are supported.',
          }),
      )
      .exactOptional(),
    DefaultActions: z
      .intersection(
        ActionsSchema,
        z.any().meta({ description: 'The default actions for the listener.' }),
      )
      .exactOptional(),
    AlpnPolicy: z
      .intersection(
        AlpnPolicyNameSchema,
        z
          .any()
          .meta({
            description:
              '[TLS listener] The name of the Application-Layer Protocol Negotiation (ALPN) policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a listener.' })
  .meta({ ref: 'Listener' })

export type Listener = z.infer<typeof ListenerSchema>

export const ListenersSchema = z.array(ListenerSchema).meta({ ref: 'Listeners' })

export type Listeners = z.infer<typeof ListenersSchema>

export const CreateListenerOutputSchema = z
  .object({
    Listeners: z
      .intersection(
        ListenersSchema,
        z.any().meta({ description: 'Information about the listener.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateListenerOutput' })

export type CreateListenerOutput = z.infer<typeof CreateListenerOutputSchema>

export const DuplicateListenerExceptionSchema = z.any().meta({ ref: 'DuplicateListenerException' })

export type DuplicateListenerException = z.infer<typeof DuplicateListenerExceptionSchema>

export const TooManyListenersExceptionSchema = z.any().meta({ ref: 'TooManyListenersException' })

export type TooManyListenersException = z.infer<typeof TooManyListenersExceptionSchema>

export const TargetGroupAssociationLimitExceptionSchema = z
  .any()
  .meta({ ref: 'TargetGroupAssociationLimitException' })

export type TargetGroupAssociationLimitException = z.infer<
  typeof TargetGroupAssociationLimitExceptionSchema
>

export const InvalidConfigurationRequestExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidConfigurationRequestException' })

export type InvalidConfigurationRequestException = z.infer<
  typeof InvalidConfigurationRequestExceptionSchema
>

export const IncompatibleProtocolsExceptionSchema = z
  .any()
  .meta({ ref: 'IncompatibleProtocolsException' })

export type IncompatibleProtocolsException = z.infer<typeof IncompatibleProtocolsExceptionSchema>

export const SSLPolicyNotFoundExceptionSchema = z.any().meta({ ref: 'SSLPolicyNotFoundException' })

export type SSLPolicyNotFoundException = z.infer<typeof SSLPolicyNotFoundExceptionSchema>

export const UnsupportedProtocolExceptionSchema = z
  .any()
  .meta({ ref: 'UnsupportedProtocolException' })

export type UnsupportedProtocolException = z.infer<typeof UnsupportedProtocolExceptionSchema>

export const TooManyRegistrationsForTargetIdExceptionSchema = z
  .any()
  .meta({ ref: 'TooManyRegistrationsForTargetIdException' })

export type TooManyRegistrationsForTargetIdException = z.infer<
  typeof TooManyRegistrationsForTargetIdExceptionSchema
>

export const TooManyTargetsExceptionSchema = z.any().meta({ ref: 'TooManyTargetsException' })

export type TooManyTargetsException = z.infer<typeof TooManyTargetsExceptionSchema>

export const TooManyActionsExceptionSchema = z.any().meta({ ref: 'TooManyActionsException' })

export type TooManyActionsException = z.infer<typeof TooManyActionsExceptionSchema>

export const InvalidLoadBalancerActionExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidLoadBalancerActionException' })

export type InvalidLoadBalancerActionException = z.infer<
  typeof InvalidLoadBalancerActionExceptionSchema
>

export const TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema = z
  .any()
  .meta({ ref: 'TooManyUniqueTargetGroupsPerLoadBalancerException' })

export type TooManyUniqueTargetGroupsPerLoadBalancerException = z.infer<
  typeof TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema
>

export const ALPNPolicyNotSupportedExceptionSchema = z
  .any()
  .meta({ ref: 'ALPNPolicyNotSupportedException' })

export type ALPNPolicyNotSupportedException = z.infer<typeof ALPNPolicyNotSupportedExceptionSchema>

export const DNSNameSchema = z.string().meta({ ref: 'DNSName' })

export type DNSName = z.infer<typeof DNSNameSchema>

export const CanonicalHostedZoneIdSchema = z.string().meta({ ref: 'CanonicalHostedZoneId' })

export type CanonicalHostedZoneId = z.infer<typeof CanonicalHostedZoneIdSchema>

export const CreatedTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreatedTime' })

export type CreatedTime = z.infer<typeof CreatedTimeSchema>

export const LoadBalancerNameSchema = z.string().meta({ ref: 'LoadBalancerName' })

export type LoadBalancerName = z.infer<typeof LoadBalancerNameSchema>

export const LoadBalancerSchemeEnumSchema = z
  .enum(['internet-facing', 'internal'])
  .meta({ ref: 'LoadBalancerSchemeEnum' })

export type LoadBalancerSchemeEnum = z.infer<typeof LoadBalancerSchemeEnumSchema>

export const VpcIdSchema = z.string().meta({ ref: 'VpcId' })

export type VpcId = z.infer<typeof VpcIdSchema>

export const LoadBalancerStateEnumSchema = z
  .enum(['active', 'provisioning', 'active_impaired', 'failed'])
  .meta({ ref: 'LoadBalancerStateEnum' })

export type LoadBalancerStateEnum = z.infer<typeof LoadBalancerStateEnumSchema>

export const StateReasonSchema = z.string().meta({ ref: 'StateReason' })

export type StateReason = z.infer<typeof StateReasonSchema>

export const LoadBalancerStateSchema = z
  .object({
    Code: z
      .intersection(
        LoadBalancerStateEnumSchema,
        z
          .any()
          .meta({
            description:
              'The state code. The initial state of the load balancer is <code>provisioning</code>. After the load balancer is fully set up and ready to route traffic, its state is <code>active</code>. If load balancer is routing traffic but does not have the resources it needs to scale, its state is<code>active_impaired</code>. If the load balancer could not be set up, its state is <code>failed</code>.',
          }),
      )
      .exactOptional(),
    Reason: z
      .intersection(StateReasonSchema, z.any().meta({ description: 'A description of the state.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the state of the load balancer.' })
  .meta({ ref: 'LoadBalancerState' })

export type LoadBalancerState = z.infer<typeof LoadBalancerStateSchema>

export const LoadBalancerTypeEnumSchema = z
  .enum(['application', 'network', 'gateway'])
  .meta({ ref: 'LoadBalancerTypeEnum' })

export type LoadBalancerTypeEnum = z.infer<typeof LoadBalancerTypeEnumSchema>

export const ZoneNameSchema = z.string().meta({ ref: 'ZoneName' })

export type ZoneName = z.infer<typeof ZoneNameSchema>

export const SubnetIdSchema = z.string().meta({ ref: 'SubnetId' })

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const OutpostIdSchema = z.string().meta({ ref: 'OutpostId' })

export type OutpostId = z.infer<typeof OutpostIdSchema>

export const IpAddressSchema = z.string().meta({ ref: 'IpAddress' })

export type IpAddress = z.infer<typeof IpAddressSchema>

export const AllocationIdSchema = z.string().meta({ ref: 'AllocationId' })

export type AllocationId = z.infer<typeof AllocationIdSchema>

export const PrivateIPv4AddressSchema = z.string().meta({ ref: 'PrivateIPv4Address' })

export type PrivateIPv4Address = z.infer<typeof PrivateIPv4AddressSchema>

export const IPv6AddressSchema = z.string().meta({ ref: 'IPv6Address' })

export type IPv6Address = z.infer<typeof IPv6AddressSchema>

export const LoadBalancerAddressSchema = z
  .object({
    IpAddress: z
      .intersection(IpAddressSchema, z.any().meta({ description: 'The static IP address.' }))
      .exactOptional(),
    AllocationId: z
      .intersection(
        AllocationIdSchema,
        z
          .any()
          .meta({
            description:
              '[Network Load Balancers] The allocation ID of the Elastic IP address for an internal-facing load balancer.',
          }),
      )
      .exactOptional(),
    PrivateIPv4Address: z
      .intersection(
        PrivateIPv4AddressSchema,
        z
          .any()
          .meta({
            description:
              '[Network Load Balancers] The private IPv4 address for an internal load balancer.',
          }),
      )
      .exactOptional(),
    IPv6Address: z
      .intersection(
        IPv6AddressSchema,
        z.any().meta({ description: '[Network Load Balancers] The IPv6 address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a static IP address for a load balancer.' })
  .meta({ ref: 'LoadBalancerAddress' })

export type LoadBalancerAddress = z.infer<typeof LoadBalancerAddressSchema>

export const LoadBalancerAddressesSchema = z
  .array(LoadBalancerAddressSchema)
  .meta({ ref: 'LoadBalancerAddresses' })

export type LoadBalancerAddresses = z.infer<typeof LoadBalancerAddressesSchema>

export const AvailabilityZoneSchema = z
  .object({
    ZoneName: z
      .intersection(
        ZoneNameSchema,
        z.any().meta({ description: 'The name of the Availability Zone.' }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(
        SubnetIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the subnet. You can specify one subnet per Availability Zone.',
          }),
      )
      .exactOptional(),
    OutpostId: z
      .intersection(
        OutpostIdSchema,
        z
          .any()
          .meta({ description: '[Application Load Balancers on Outposts] The ID of the Outpost.' }),
      )
      .exactOptional(),
    LoadBalancerAddresses: z
      .intersection(
        LoadBalancerAddressesSchema,
        z
          .any()
          .meta({
            description:
              '[Network Load Balancers] If you need static IP addresses for your load balancer, you can specify one Elastic IP address per Availability Zone when you create an internal-facing load balancer. For internal load balancers, you can specify a private IP address from the IPv4 range of the subnet.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an Availability Zone.' })
  .meta({ ref: 'AvailabilityZone' })

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const AvailabilityZonesSchema = z
  .array(AvailabilityZoneSchema)
  .meta({ ref: 'AvailabilityZones' })

export type AvailabilityZones = z.infer<typeof AvailabilityZonesSchema>

export const SecurityGroupIdSchema = z.string().meta({ ref: 'SecurityGroupId' })

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupsSchema = z.array(SecurityGroupIdSchema).meta({ ref: 'SecurityGroups' })

export type SecurityGroups = z.infer<typeof SecurityGroupsSchema>

export const IpAddressTypeSchema = z.enum(['ipv4', 'dualstack']).meta({ ref: 'IpAddressType' })

export type IpAddressType = z.infer<typeof IpAddressTypeSchema>

export const CustomerOwnedIpv4PoolSchema = z
  .string()
  .regex(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/)
  .max(256)
  .meta({ ref: 'CustomerOwnedIpv4Pool' })

export type CustomerOwnedIpv4Pool = z.infer<typeof CustomerOwnedIpv4PoolSchema>

export const LoadBalancerSchema = z
  .object({
    LoadBalancerArn: z
      .intersection(
        LoadBalancerArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
      )
      .exactOptional(),
    DNSName: z
      .intersection(
        DNSNameSchema,
        z.any().meta({ description: 'The public DNS name of the load balancer.' }),
      )
      .exactOptional(),
    CanonicalHostedZoneId: z
      .intersection(
        CanonicalHostedZoneIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Route 53 hosted zone associated with the load balancer.',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreatedTimeSchema,
        z.any().meta({ description: 'The date and time the load balancer was created.' }),
      )
      .exactOptional(),
    LoadBalancerName: z
      .intersection(
        LoadBalancerNameSchema,
        z.any().meta({ description: 'The name of the load balancer.' }),
      )
      .exactOptional(),
    Scheme: z
      .intersection(
        LoadBalancerSchemeEnumSchema,
        z
          .any()
          .meta({
            description:
              '<p>The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes. Therefore, Internet-facing load balancers can route requests from clients over the internet.</p> <p>The nodes of an internal load balancer have only private IP addresses. The DNS name of an internal load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore, internal load balancers can route requests only from clients with access to the VPC for the load balancer.</p>',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        VpcIdSchema,
        z.any().meta({ description: 'The ID of the VPC for the load balancer.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        LoadBalancerStateSchema,
        z.any().meta({ description: 'The state of the load balancer.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        LoadBalancerTypeEnumSchema,
        z.any().meta({ description: 'The type of load balancer.' }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z.any().meta({ description: 'The subnets for the load balancer.' }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z.any().meta({ description: 'The IDs of the security groups for the load balancer.' }),
      )
      .exactOptional(),
    IpAddressType: z
      .intersection(
        IpAddressTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses).',
          }),
      )
      .exactOptional(),
    CustomerOwnedIpv4Pool: z
      .intersection(
        CustomerOwnedIpv4PoolSchema,
        z
          .any()
          .meta({
            description:
              '[Application Load Balancers on Outposts] The ID of the customer-owned address pool.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a load balancer.' })
  .meta({ ref: 'LoadBalancer' })

export type LoadBalancer = z.infer<typeof LoadBalancerSchema>

export const LoadBalancersSchema = z.array(LoadBalancerSchema).meta({ ref: 'LoadBalancers' })

export type LoadBalancers = z.infer<typeof LoadBalancersSchema>

export const CreateLoadBalancerOutputSchema = z
  .object({
    LoadBalancers: z
      .intersection(
        LoadBalancersSchema,
        z.any().meta({ description: 'Information about the load balancer.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateLoadBalancerOutput' })

export type CreateLoadBalancerOutput = z.infer<typeof CreateLoadBalancerOutputSchema>

export const SubnetMappingSchema = z
  .object({
    SubnetId: z
      .intersection(SubnetIdSchema, z.any().meta({ description: 'The ID of the subnet.' }))
      .exactOptional(),
    AllocationId: z
      .intersection(
        AllocationIdSchema,
        z
          .any()
          .meta({
            description:
              '[Network Load Balancers] The allocation ID of the Elastic IP address for an internet-facing load balancer.',
          }),
      )
      .exactOptional(),
    PrivateIPv4Address: z
      .intersection(
        PrivateIPv4AddressSchema,
        z
          .any()
          .meta({
            description:
              '[Network Load Balancers] The private IPv4 address for an internal load balancer.',
          }),
      )
      .exactOptional(),
    IPv6Address: z
      .intersection(
        IPv6AddressSchema,
        z.any().meta({ description: '[Network Load Balancers] The IPv6 address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a subnet mapping.' })
  .meta({ ref: 'SubnetMapping' })

export type SubnetMapping = z.infer<typeof SubnetMappingSchema>

export const DuplicateLoadBalancerNameExceptionSchema = z
  .any()
  .meta({ ref: 'DuplicateLoadBalancerNameException' })

export type DuplicateLoadBalancerNameException = z.infer<
  typeof DuplicateLoadBalancerNameExceptionSchema
>

export const TooManyLoadBalancersExceptionSchema = z
  .any()
  .meta({ ref: 'TooManyLoadBalancersException' })

export type TooManyLoadBalancersException = z.infer<typeof TooManyLoadBalancersExceptionSchema>

export const SubnetNotFoundExceptionSchema = z.any().meta({ ref: 'SubnetNotFoundException' })

export type SubnetNotFoundException = z.infer<typeof SubnetNotFoundExceptionSchema>

export const InvalidSubnetExceptionSchema = z.any().meta({ ref: 'InvalidSubnetException' })

export type InvalidSubnetException = z.infer<typeof InvalidSubnetExceptionSchema>

export const InvalidSecurityGroupExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidSecurityGroupException' })

export type InvalidSecurityGroupException = z.infer<typeof InvalidSecurityGroupExceptionSchema>

export const InvalidSchemeExceptionSchema = z.any().meta({ ref: 'InvalidSchemeException' })

export type InvalidSchemeException = z.infer<typeof InvalidSchemeExceptionSchema>

export const ResourceInUseExceptionSchema = z.any().meta({ ref: 'ResourceInUseException' })

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const AllocationIdNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'AllocationIdNotFoundException' })

export type AllocationIdNotFoundException = z.infer<typeof AllocationIdNotFoundExceptionSchema>

export const AvailabilityZoneNotSupportedExceptionSchema = z
  .any()
  .meta({ ref: 'AvailabilityZoneNotSupportedException' })

export type AvailabilityZoneNotSupportedException = z.infer<
  typeof AvailabilityZoneNotSupportedExceptionSchema
>

export const OperationNotPermittedExceptionSchema = z
  .any()
  .meta({ ref: 'OperationNotPermittedException' })

export type OperationNotPermittedException = z.infer<typeof OperationNotPermittedExceptionSchema>

export const RuleArnSchema = z.string().meta({ ref: 'RuleArn' })

export type RuleArn = z.infer<typeof RuleArnSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const ConditionFieldNameSchema = z.string().max(64).meta({ ref: 'ConditionFieldName' })

export type ConditionFieldName = z.infer<typeof ConditionFieldNameSchema>

export const StringValueSchema = z.string().meta({ ref: 'StringValue' })

export type StringValue = z.infer<typeof StringValueSchema>

export const ListOfStringSchema = z.array(StringValueSchema).meta({ ref: 'ListOfString' })

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const HostHeaderConditionConfigSchema = z
  .object({
    Values: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a host header condition.' })
  .meta({ ref: 'HostHeaderConditionConfig' })

export type HostHeaderConditionConfig = z.infer<typeof HostHeaderConditionConfigSchema>

export const PathPatternConditionConfigSchema = z
  .object({
    Values: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a path pattern condition.' })
  .meta({ ref: 'PathPatternConditionConfig' })

export type PathPatternConditionConfig = z.infer<typeof PathPatternConditionConfigSchema>

export const HttpHeaderConditionNameSchema = z.string().meta({ ref: 'HttpHeaderConditionName' })

export type HttpHeaderConditionName = z.infer<typeof HttpHeaderConditionNameSchema>

export const HttpHeaderConditionConfigSchema = z
  .object({
    HttpHeaderName: z
      .intersection(
        HttpHeaderConditionNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.</p> <p>You can't use an HTTP header condition to specify the host header. Use <a>HostHeaderConditionConfig</a> to specify a host header condition.</p>",
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The strings to compare against the value of the HTTP header. The maximum size of each string is 128 characters. The comparison strings are case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If the same header appears multiple times in the request, we search them in order until a match is found.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the value of the HTTP header. To require that all of the strings are a match, create one condition per string.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
  })
  .meta({ ref: 'HttpHeaderConditionConfig' })

export type HttpHeaderConditionConfig = z.infer<typeof HttpHeaderConditionConfigSchema>

export const QueryStringKeyValuePairSchema = z
  .object({
    Key: z
      .intersection(
        StringValueSchema,
        z.any().meta({ description: 'The key. You can omit the key.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(StringValueSchema, z.any().meta({ description: 'The value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a key/value pair.' })
  .meta({ ref: 'QueryStringKeyValuePair' })

export type QueryStringKeyValuePair = z.infer<typeof QueryStringKeyValuePairSchema>

export const QueryStringKeyValuePairListSchema = z
  .array(QueryStringKeyValuePairSchema)
  .meta({ ref: 'QueryStringKeyValuePairList' })

export type QueryStringKeyValuePairList = z.infer<typeof QueryStringKeyValuePairListSchema>

export const QueryStringConditionConfigSchema = z
  .object({
    Values: z
      .intersection(
        QueryStringKeyValuePairListSchema,
        z
          .any()
          .meta({
            description:
              "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
  })
  .meta({ ref: 'QueryStringConditionConfig' })

export type QueryStringConditionConfig = z.infer<typeof QueryStringConditionConfigSchema>

export const HttpRequestMethodConditionConfigSchema = z
  .object({
    Values: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
  })
  .meta({ ref: 'HttpRequestMethodConditionConfig' })

export type HttpRequestMethodConditionConfig = z.infer<
  typeof HttpRequestMethodConditionConfigSchema
>

export const SourceIpConditionConfigSchema = z
  .object({
    Values: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
  })
  .meta({ ref: 'SourceIpConditionConfig' })

export type SourceIpConditionConfig = z.infer<typeof SourceIpConditionConfigSchema>

export const RuleConditionSchema = z
  .object({
    Field: z
      .intersection(
        ConditionFieldNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The field in the HTTP request. The following are the possible values:</p> <ul> <li> <p> <code>http-header</code> </p> </li> <li> <p> <code>http-request-method</code> </p> </li> <li> <p> <code>host-header</code> </p> </li> <li> <p> <code>path-pattern</code> </p> </li> <li> <p> <code>query-string</code> </p> </li> <li> <p> <code>source-ip</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The condition value. Specify only when <code>Field</code> is <code>host-header</code> or <code>path-pattern</code>. Alternatively, to specify multiple host names or multiple path patterns, use <code>HostHeaderConfig</code> or <code>PathPatternConfig</code>.</p> <p>If <code>Field</code> is <code>host-header</code> and you are not using <code>HostHeaderConfig</code>, you can specify a single host name (for example, my.example.com) in <code>Values</code>. A host name is case insensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>- .</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul> <p>If <code>Field</code> is <code>path-pattern</code> and you are not using <code>PathPatternConfig</code>, you can specify a single path pattern (for example, /img/*) in <code>Values</code>. A path pattern is case-sensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>_ - . $ / ~ " \' @ : +</p> </li> <li> <p>&amp; (using &amp;amp;)</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    HostHeaderConfig: z
      .intersection(
        HostHeaderConditionConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information for a host header condition. Specify only when <code>Field</code> is <code>host-header</code>.',
          }),
      )
      .exactOptional(),
    PathPatternConfig: z
      .intersection(
        PathPatternConditionConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information for a path pattern condition. Specify only when <code>Field</code> is <code>path-pattern</code>.',
          }),
      )
      .exactOptional(),
    HttpHeaderConfig: z
      .intersection(
        HttpHeaderConditionConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information for an HTTP header condition. Specify only when <code>Field</code> is <code>http-header</code>.',
          }),
      )
      .exactOptional(),
    QueryStringConfig: z
      .intersection(
        QueryStringConditionConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information for a query string condition. Specify only when <code>Field</code> is <code>query-string</code>.',
          }),
      )
      .exactOptional(),
    HttpRequestMethodConfig: z
      .intersection(
        HttpRequestMethodConditionConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information for an HTTP method condition. Specify only when <code>Field</code> is <code>http-request-method</code>.',
          }),
      )
      .exactOptional(),
    SourceIpConfig: z
      .intersection(
        SourceIpConditionConfigSchema,
        z
          .any()
          .meta({
            description:
              'Information for a source IP condition. Specify only when <code>Field</code> is <code>source-ip</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
  })
  .meta({ ref: 'RuleCondition' })

export type RuleCondition = z.infer<typeof RuleConditionSchema>

export const RuleConditionListSchema = z
  .array(RuleConditionSchema)
  .meta({ ref: 'RuleConditionList' })

export type RuleConditionList = z.infer<typeof RuleConditionListSchema>

export const IsDefaultSchema = z.boolean().meta({ ref: 'IsDefault' })

export type IsDefault = z.infer<typeof IsDefaultSchema>

export const RuleSchema = z
  .object({
    RuleArn: z
      .intersection(
        RuleArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
      )
      .exactOptional(),
    Priority: z
      .intersection(StringSchema, z.any().meta({ description: 'The priority.' }))
      .exactOptional(),
    Conditions: z
      .intersection(
        RuleConditionListSchema,
        z
          .any()
          .meta({
            description:
              'The conditions. Each rule can include zero or one of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>, and zero or more of the following conditions: <code>http-header</code> and <code>query-string</code>.',
          }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        ActionsSchema,
        z
          .any()
          .meta({
            description:
              'The actions. Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>redirect</code>, or <code>fixed-response</code>, and it must be the last action to be performed.',
          }),
      )
      .exactOptional(),
    IsDefault: z
      .intersection(
        IsDefaultSchema,
        z.any().meta({ description: 'Indicates whether this is the default rule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a rule.' })
  .meta({ ref: 'Rule' })

export type Rule = z.infer<typeof RuleSchema>

export const RulesSchema = z.array(RuleSchema).meta({ ref: 'Rules' })

export type Rules = z.infer<typeof RulesSchema>

export const CreateRuleOutputSchema = z
  .object({
    Rules: z
      .intersection(RulesSchema, z.any().meta({ description: 'Information about the rule.' }))
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateRuleOutput' })

export type CreateRuleOutput = z.infer<typeof CreateRuleOutputSchema>

export const PriorityInUseExceptionSchema = z.any().meta({ ref: 'PriorityInUseException' })

export type PriorityInUseException = z.infer<typeof PriorityInUseExceptionSchema>

export const TooManyTargetGroupsExceptionSchema = z
  .any()
  .meta({ ref: 'TooManyTargetGroupsException' })

export type TooManyTargetGroupsException = z.infer<typeof TooManyTargetGroupsExceptionSchema>

export const TooManyRulesExceptionSchema = z.any().meta({ ref: 'TooManyRulesException' })

export type TooManyRulesException = z.infer<typeof TooManyRulesExceptionSchema>

export const TargetGroupNameSchema = z.string().meta({ ref: 'TargetGroupName' })

export type TargetGroupName = z.infer<typeof TargetGroupNameSchema>

export const HealthCheckPortSchema = z.string().meta({ ref: 'HealthCheckPort' })

export type HealthCheckPort = z.infer<typeof HealthCheckPortSchema>

export const HealthCheckEnabledSchema = z.boolean().meta({ ref: 'HealthCheckEnabled' })

export type HealthCheckEnabled = z.infer<typeof HealthCheckEnabledSchema>

export const HealthCheckIntervalSecondsSchema = z
  .int()
  .min(5)
  .max(300)
  .meta({ ref: 'HealthCheckIntervalSeconds' })

export type HealthCheckIntervalSeconds = z.infer<typeof HealthCheckIntervalSecondsSchema>

export const HealthCheckTimeoutSecondsSchema = z
  .int()
  .min(2)
  .max(120)
  .meta({ ref: 'HealthCheckTimeoutSeconds' })

export type HealthCheckTimeoutSeconds = z.infer<typeof HealthCheckTimeoutSecondsSchema>

export const HealthCheckThresholdCountSchema = z
  .int()
  .min(2)
  .max(10)
  .meta({ ref: 'HealthCheckThresholdCount' })

export type HealthCheckThresholdCount = z.infer<typeof HealthCheckThresholdCountSchema>

export const PathSchema = z.string().min(1).max(1024).meta({ ref: 'Path' })

export type Path = z.infer<typeof PathSchema>

export const HttpCodeSchema = z.string().meta({ ref: 'HttpCode' })

export type HttpCode = z.infer<typeof HttpCodeSchema>

export const GrpcCodeSchema = z.string().meta({ ref: 'GrpcCode' })

export type GrpcCode = z.infer<typeof GrpcCodeSchema>

export const MatcherSchema = z
  .object({
    HttpCode: z
      .intersection(
        HttpCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
          }),
      )
      .exactOptional(),
    GrpcCode: z
      .intersection(
        GrpcCodeSchema,
        z
          .any()
          .meta({
            description:
              'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
  })
  .meta({ ref: 'Matcher' })

export type Matcher = z.infer<typeof MatcherSchema>

export const LoadBalancerArnsSchema = z
  .array(LoadBalancerArnSchema)
  .meta({ ref: 'LoadBalancerArns' })

export type LoadBalancerArns = z.infer<typeof LoadBalancerArnsSchema>

export const TargetTypeEnumSchema = z
  .enum(['instance', 'ip', 'lambda', 'alb'])
  .meta({ ref: 'TargetTypeEnum' })

export type TargetTypeEnum = z.infer<typeof TargetTypeEnumSchema>

export const ProtocolVersionSchema = z.string().meta({ ref: 'ProtocolVersion' })

export type ProtocolVersion = z.infer<typeof ProtocolVersionSchema>

export const TargetGroupIpAddressTypeEnumSchema = z
  .enum(['ipv4', 'ipv6'])
  .meta({ ref: 'TargetGroupIpAddressTypeEnum' })

export type TargetGroupIpAddressTypeEnum = z.infer<typeof TargetGroupIpAddressTypeEnumSchema>

export const TargetGroupSchema = z
  .object({
    TargetGroupArn: z
      .intersection(
        TargetGroupArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
      )
      .exactOptional(),
    TargetGroupName: z
      .intersection(
        TargetGroupNameSchema,
        z.any().meta({ description: 'The name of the target group.' }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        ProtocolEnumSchema,
        z.any().meta({ description: 'The protocol to use for routing traffic to the targets.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              'The port on which the targets are listening. Not used if the target is a Lambda function.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        VpcIdSchema,
        z.any().meta({ description: 'The ID of the VPC for the targets.' }),
      )
      .exactOptional(),
    HealthCheckProtocol: z
      .intersection(
        ProtocolEnumSchema,
        z
          .any()
          .meta({
            description:
              'The protocol to use to connect with the target. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
          }),
      )
      .exactOptional(),
    HealthCheckPort: z
      .intersection(
        HealthCheckPortSchema,
        z.any().meta({ description: 'The port to use to connect with the target.' }),
      )
      .exactOptional(),
    HealthCheckEnabled: z
      .intersection(
        HealthCheckEnabledSchema,
        z.any().meta({ description: 'Indicates whether health checks are enabled.' }),
      )
      .exactOptional(),
    HealthCheckIntervalSeconds: z
      .intersection(
        HealthCheckIntervalSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The approximate amount of time, in seconds, between health checks of an individual target.',
          }),
      )
      .exactOptional(),
    HealthCheckTimeoutSeconds: z
      .intersection(
        HealthCheckTimeoutSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, during which no response means a failed health check.',
          }),
      )
      .exactOptional(),
    HealthyThresholdCount: z
      .intersection(
        HealthCheckThresholdCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of consecutive health checks successes required before considering an unhealthy target healthy.',
          }),
      )
      .exactOptional(),
    UnhealthyThresholdCount: z
      .intersection(
        HealthCheckThresholdCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of consecutive health check failures required before considering the target unhealthy.',
          }),
      )
      .exactOptional(),
    HealthCheckPath: z
      .intersection(
        PathSchema,
        z.any().meta({ description: 'The destination for health checks on the targets.' }),
      )
      .exactOptional(),
    Matcher: z
      .intersection(
        MatcherSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP or gRPC codes to use when checking for a successful response from a target.',
          }),
      )
      .exactOptional(),
    LoadBalancerArns: z
      .intersection(
        LoadBalancerArnsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARN) of the load balancers that route traffic to this target group.',
          }),
      )
      .exactOptional(),
    TargetType: z
      .intersection(
        TargetTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The type of target that you must specify when registering targets with this target group. The possible values are <code>instance</code> (register targets by instance ID), <code>ip</code> (register targets by IP address), <code>lambda</code> (register a single Lambda function as a target), or <code>alb</code> (register a single Application Load Balancer as a target).',
          }),
      )
      .exactOptional(),
    ProtocolVersion: z
      .intersection(
        ProtocolVersionSchema,
        z
          .any()
          .meta({
            description:
              '[HTTP/HTTPS protocol] The protocol version. The possible values are <code>GRPC</code>, <code>HTTP1</code>, and <code>HTTP2</code>.',
          }),
      )
      .exactOptional(),
    IpAddressType: z
      .intersection(
        TargetGroupIpAddressTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The type of IP address used for this target group. The possible values are <code>ipv4</code> and <code>ipv6</code>. This is an optional parameter. If not specified, the IP address type defaults to <code>ipv4</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a target group.' })
  .meta({ ref: 'TargetGroup' })

export type TargetGroup = z.infer<typeof TargetGroupSchema>

export const TargetGroupsSchema = z.array(TargetGroupSchema).meta({ ref: 'TargetGroups' })

export type TargetGroups = z.infer<typeof TargetGroupsSchema>

export const CreateTargetGroupOutputSchema = z
  .object({
    TargetGroups: z
      .intersection(
        TargetGroupsSchema,
        z.any().meta({ description: 'Information about the target group.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateTargetGroupOutput' })

export type CreateTargetGroupOutput = z.infer<typeof CreateTargetGroupOutputSchema>

export const DuplicateTargetGroupNameExceptionSchema = z
  .any()
  .meta({ ref: 'DuplicateTargetGroupNameException' })

export type DuplicateTargetGroupNameException = z.infer<
  typeof DuplicateTargetGroupNameExceptionSchema
>

export const DeleteListenerOutputSchema = z.object({}).meta({ ref: 'DeleteListenerOutput' })

export type DeleteListenerOutput = z.infer<typeof DeleteListenerOutputSchema>

export const DeleteLoadBalancerOutputSchema = z.object({}).meta({ ref: 'DeleteLoadBalancerOutput' })

export type DeleteLoadBalancerOutput = z.infer<typeof DeleteLoadBalancerOutputSchema>

export const DeleteRuleOutputSchema = z.object({}).meta({ ref: 'DeleteRuleOutput' })

export type DeleteRuleOutput = z.infer<typeof DeleteRuleOutputSchema>

export const DeleteTargetGroupOutputSchema = z.object({}).meta({ ref: 'DeleteTargetGroupOutput' })

export type DeleteTargetGroupOutput = z.infer<typeof DeleteTargetGroupOutputSchema>

export const DeregisterTargetsOutputSchema = z.object({}).meta({ ref: 'DeregisterTargetsOutput' })

export type DeregisterTargetsOutput = z.infer<typeof DeregisterTargetsOutputSchema>

export const TargetIdSchema = z.string().meta({ ref: 'TargetId' })

export type TargetId = z.infer<typeof TargetIdSchema>

export const TargetDescriptionSchema = z
  .object({
    Id: z.intersection(
      TargetIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
        }),
    ),
    Port: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
          }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        ZoneNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a target.' })
  .meta({ ref: 'TargetDescription' })

export type TargetDescription = z.infer<typeof TargetDescriptionSchema>

export const InvalidTargetExceptionSchema = z.any().meta({ ref: 'InvalidTargetException' })

export type InvalidTargetException = z.infer<typeof InvalidTargetExceptionSchema>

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
              '<p>The name of the limit. The possible values are:</p> <ul> <li> <p>application-load-balancers</p> </li> <li> <p>condition-values-per-alb-rule</p> </li> <li> <p>condition-wildcards-per-alb-rule</p> </li> <li> <p>gateway-load-balancers</p> </li> <li> <p>gateway-load-balancers-per-vpc</p> </li> <li> <p>geneve-target-groups</p> </li> <li> <p>listeners-per-application-load-balancer</p> </li> <li> <p>listeners-per-network-load-balancer</p> </li> <li> <p>network-load-balancers</p> </li> <li> <p>rules-per-application-load-balancer</p> </li> <li> <p>target-groups</p> </li> <li> <p>target-groups-per-action-on-application-load-balancer</p> </li> <li> <p>target-groups-per-action-on-network-load-balancer</p> </li> <li> <p>target-groups-per-application-load-balancer</p> </li> <li> <p>targets-per-application-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-gateway-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-network-load-balancer</p> </li> <li> <p>targets-per-network-load-balancer</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Max: z
      .intersection(MaxSchema, z.any().meta({ description: 'The maximum value of the limit.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an Elastic Load Balancing resource limit for your Amazon Web Services account.',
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
              'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAccountLimitsOutput' })

export type DescribeAccountLimitsOutput = z.infer<typeof DescribeAccountLimitsOutputSchema>

export const DescribeListenerCertificatesOutputSchema = z
  .object({
    Certificates: z
      .intersection(
        CertificateListSchema,
        z.any().meta({ description: 'Information about the certificates.' }),
      )
      .exactOptional(),
    NextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeListenerCertificatesOutput' })

export type DescribeListenerCertificatesOutput = z.infer<
  typeof DescribeListenerCertificatesOutputSchema
>

export const DescribeListenersOutputSchema = z
  .object({
    Listeners: z
      .intersection(
        ListenersSchema,
        z.any().meta({ description: 'Information about the listeners.' }),
      )
      .exactOptional(),
    NextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeListenersOutput' })

export type DescribeListenersOutput = z.infer<typeof DescribeListenersOutputSchema>

export const LoadBalancerAttributeKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9._]+$/)
  .max(256)
  .meta({ ref: 'LoadBalancerAttributeKey' })

export type LoadBalancerAttributeKey = z.infer<typeof LoadBalancerAttributeKeySchema>

export const LoadBalancerAttributeValueSchema = z
  .string()
  .max(1024)
  .meta({ ref: 'LoadBalancerAttributeValue' })

export type LoadBalancerAttributeValue = z.infer<typeof LoadBalancerAttributeValueSchema>

export const LoadBalancerAttributeSchema = z
  .object({
    Key: z
      .intersection(
        LoadBalancerAttributeKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the attribute.</p> <p>The following attributes are supported by all load balancers:</p> <ul> <li> <p> <code>deletion_protection.enabled</code> - Indicates whether deletion protection is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>load_balancing.cross_zone.enabled</code> - Indicates whether cross-zone load balancing is enabled. The possible values are <code>true</code> and <code>false</code>. The default for Network Load Balancers and Gateway Load Balancers is <code>false</code>. The default for Application Load Balancers is <code>true</code>, and cannot be changed.</p> </li> </ul> <p>The following attributes are supported by both Application Load Balancers and Network Load Balancers:</p> <ul> <li> <p> <code>access_logs.s3.enabled</code> - Indicates whether access logs are enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>access_logs.s3.bucket</code> - The name of the S3 bucket for the access logs. This attribute is required if access logs are enabled. The bucket must exist in the same region as the load balancer and have a bucket policy that grants Elastic Load Balancing permissions to write to the bucket.</p> </li> <li> <p> <code>access_logs.s3.prefix</code> - The prefix for the location in the S3 bucket for the access logs.</p> </li> <li> <p> <code>ipv6.deny_all_igw_traffic</code> - Blocks internet gateway (IGW) access to the load balancer. It is set to <code>false</code> for internet-facing load balancers and <code>true</code> for internal load balancers, preventing unintended access to your internal load balancer through an internet gateway.</p> </li> </ul> <p>The following attributes are supported by only Application Load Balancers:</p> <ul> <li> <p> <code>idle_timeout.timeout_seconds</code> - The idle timeout value, in seconds. The valid range is 1-4000 seconds. The default is 60 seconds.</p> </li> <li> <p> <code>routing.http.desync_mitigation_mode</code> - Determines how the load balancer handles requests that might pose a security risk to your application. The possible values are <code>monitor</code>, <code>defensive</code>, and <code>strictest</code>. The default is <code>defensive</code>.</p> </li> <li> <p> <code>routing.http.drop_invalid_header_fields.enabled</code> - Indicates whether HTTP headers with invalid header fields are removed by the load balancer (<code>true</code>) or routed to targets (<code>false</code>). The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.preserve_host_header.enabled</code> - Indicates whether the Application Load Balancer should preserve the <code>Host</code> header in the HTTP request and send it to the target without any change. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.x_amzn_tls_version_and_cipher_suite.enabled</code> - Indicates whether the two headers (<code>x-amzn-tls-version</code> and <code>x-amzn-tls-cipher-suite</code>), which contain information about the negotiated TLS version and cipher suite, are added to the client request before sending it to the target. The <code>x-amzn-tls-version</code> header has information about the TLS protocol version negotiated with the client, and the <code>x-amzn-tls-cipher-suite</code> header has information about the cipher suite negotiated with the client. Both headers are in OpenSSL format. The possible values for the attribute are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.xff_client_port.enabled</code> - Indicates whether the <code>X-Forwarded-For</code> header should preserve the source port that the client used to connect to the load balancer. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.xff_header_processing.mode</code> - Enables you to modify, preserve, or remove the <code>X-Forwarded-For</code> header in the HTTP request before the Application Load Balancer sends the request to the target. The possible values are <code>append</code>, <code>preserve</code>, and <code>remove</code>. The default is <code>append</code>.</p> <ul> <li> <p>If the value is <code>append</code>, the Application Load Balancer adds the client IP address (of the last hop) to the <code>X-Forwarded-For</code> header in the HTTP request before it sends it to targets.</p> </li> <li> <p>If the value is <code>preserve</code> the Application Load Balancer preserves the <code>X-Forwarded-For</code> header in the HTTP request, and sends it to targets without any change.</p> </li> <li> <p>If the value is <code>remove</code>, the Application Load Balancer removes the <code>X-Forwarded-For</code> header in the HTTP request before it sends it to targets.</p> </li> </ul> </li> <li> <p> <code>routing.http2.enabled</code> - Indicates whether HTTP/2 is enabled. The possible values are <code>true</code> and <code>false</code>. The default is <code>true</code>. Elastic Load Balancing requires that message header names contain only alphanumeric characters and hyphens.</p> </li> <li> <p> <code>waf.fail_open.enabled</code> - Indicates whether to allow a WAF-enabled load balancer to route requests to targets if it is unable to forward the request to Amazon Web Services WAF. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        LoadBalancerAttributeValueSchema,
        z.any().meta({ description: 'The value of the attribute.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a load balancer attribute.' })
  .meta({ ref: 'LoadBalancerAttribute' })

export type LoadBalancerAttribute = z.infer<typeof LoadBalancerAttributeSchema>

export const LoadBalancerAttributesSchema = z
  .array(LoadBalancerAttributeSchema)
  .max(20)
  .meta({ ref: 'LoadBalancerAttributes' })

export type LoadBalancerAttributes = z.infer<typeof LoadBalancerAttributesSchema>

export const DescribeLoadBalancerAttributesOutputSchema = z
  .object({
    Attributes: z
      .intersection(
        LoadBalancerAttributesSchema,
        z.any().meta({ description: 'Information about the load balancer attributes.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeLoadBalancerAttributesOutput' })

export type DescribeLoadBalancerAttributesOutput = z.infer<
  typeof DescribeLoadBalancerAttributesOutputSchema
>

export const DescribeLoadBalancersOutputSchema = z
  .object({
    LoadBalancers: z
      .intersection(
        LoadBalancersSchema,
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
              'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeLoadBalancersOutput' })

export type DescribeLoadBalancersOutput = z.infer<typeof DescribeLoadBalancersOutputSchema>

export const DescribeRulesOutputSchema = z
  .object({
    Rules: z
      .intersection(RulesSchema, z.any().meta({ description: 'Information about the rules.' }))
      .exactOptional(),
    NextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeRulesOutput' })

export type DescribeRulesOutput = z.infer<typeof DescribeRulesOutputSchema>

export const SslProtocolSchema = z.string().meta({ ref: 'SslProtocol' })

export type SslProtocol = z.infer<typeof SslProtocolSchema>

export const SslProtocolsSchema = z.array(SslProtocolSchema).meta({ ref: 'SslProtocols' })

export type SslProtocols = z.infer<typeof SslProtocolsSchema>

export const CipherNameSchema = z.string().meta({ ref: 'CipherName' })

export type CipherName = z.infer<typeof CipherNameSchema>

export const CipherPrioritySchema = z.int().meta({ ref: 'CipherPriority' })

export type CipherPriority = z.infer<typeof CipherPrioritySchema>

export const CipherSchema = z
  .object({
    Name: z
      .intersection(CipherNameSchema, z.any().meta({ description: 'The name of the cipher.' }))
      .exactOptional(),
    Priority: z
      .intersection(
        CipherPrioritySchema,
        z.any().meta({ description: 'The priority of the cipher.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a cipher used in a policy.' })
  .meta({ ref: 'Cipher' })

export type Cipher = z.infer<typeof CipherSchema>

export const CiphersSchema = z.array(CipherSchema).meta({ ref: 'Ciphers' })

export type Ciphers = z.infer<typeof CiphersSchema>

export const SslPolicySchema = z
  .object({
    SslProtocols: z
      .intersection(SslProtocolsSchema, z.any().meta({ description: 'The protocols.' }))
      .exactOptional(),
    Ciphers: z
      .intersection(CiphersSchema, z.any().meta({ description: 'The ciphers.' }))
      .exactOptional(),
    Name: z
      .intersection(SslPolicyNameSchema, z.any().meta({ description: 'The name of the policy.' }))
      .exactOptional(),
    SupportedLoadBalancerTypes: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: ' The supported load balancers. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a policy used for SSL negotiation.' })
  .meta({ ref: 'SslPolicy' })

export type SslPolicy = z.infer<typeof SslPolicySchema>

export const SslPoliciesSchema = z.array(SslPolicySchema).meta({ ref: 'SslPolicies' })

export type SslPolicies = z.infer<typeof SslPoliciesSchema>

export const DescribeSSLPoliciesOutputSchema = z
  .object({
    SslPolicies: z
      .intersection(
        SslPoliciesSchema,
        z.any().meta({ description: 'Information about the security policies.' }),
      )
      .exactOptional(),
    NextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeSSLPoliciesOutput' })

export type DescribeSSLPoliciesOutput = z.infer<typeof DescribeSSLPoliciesOutputSchema>

export const TagListSchema = z.array(TagSchema).min(1).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const TagDescriptionSchema = z
  .object({
    ResourceArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'Information about the tags.' }))
      .exactOptional(),
  })
  .meta({ description: 'The tags associated with a resource.' })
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
  })
  .meta({ ref: 'DescribeTagsOutput' })

export type DescribeTagsOutput = z.infer<typeof DescribeTagsOutputSchema>

export const TargetGroupAttributeKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9._]+$/)
  .max(256)
  .meta({ ref: 'TargetGroupAttributeKey' })

export type TargetGroupAttributeKey = z.infer<typeof TargetGroupAttributeKeySchema>

export const TargetGroupAttributeValueSchema = z.string().meta({ ref: 'TargetGroupAttributeValue' })

export type TargetGroupAttributeValue = z.infer<typeof TargetGroupAttributeValueSchema>

export const TargetGroupAttributeSchema = z
  .object({
    Key: z
      .intersection(
        TargetGroupAttributeKeySchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the attribute.</p> <p>The following attributes are supported by all load balancers:</p> <ul> <li> <p> <code>deregistration_delay.timeout_seconds</code> - The amount of time, in seconds, for Elastic Load Balancing to wait before changing the state of a deregistering target from <code>draining</code> to <code>unused</code>. The range is 0-3600 seconds. The default value is 300 seconds. If the target is a Lambda function, this attribute is not supported.</p> </li> <li> <p> <code>stickiness.enabled</code> - Indicates whether target stickiness is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>stickiness.type</code> - Indicates the type of stickiness. The possible values are:</p> <ul> <li> <p> <code>lb_cookie</code> and <code>app_cookie</code> for Application Load Balancers.</p> </li> <li> <p> <code>source_ip</code> for Network Load Balancers.</p> </li> <li> <p> <code>source_ip_dest_ip</code> and <code>source_ip_dest_ip_proto</code> for Gateway Load Balancers.</p> </li> </ul> </li> </ul> <p>The following attributes are supported by Application Load Balancers and Network Load Balancers:</p> <ul> <li> <p> <code>load_balancing.cross_zone.enabled</code> - Indicates whether cross zone load balancing is enabled. The value is <code>true</code>, <code>false</code> or <code>use_load_balancer_configuration</code>. The default is <code>use_load_balancer_configuration</code>.</p> </li> <li> <p> <code>target_group_health.dns_failover.minimum_healthy_targets.count</code> - The minimum number of targets that must be healthy. If the number of healthy targets is below this value, mark the zone as unhealthy in DNS, so that traffic is routed only to healthy zones. The possible values are <code>off</code> or an integer from 1 to the maximum number of targets. The default is <code>off</code>.</p> </li> <li> <p> <code>target_group_health.dns_failover.minimum_healthy_targets.percentage</code> - The minimum percentage of targets that must be healthy. If the percentage of healthy targets is below this value, mark the zone as unhealthy in DNS, so that traffic is routed only to healthy zones. The possible values are <code>off</code> or an integer from 1 to 100. The default is <code>off</code>.</p> </li> <li> <p> <code>target_group_health.unhealthy_state_routing.minimum_healthy_targets.count</code> - The minimum number of targets that must be healthy. If the number of healthy targets is below this value, send traffic to all targets, including unhealthy targets. The possible values are 1 to the maximum number of targets. The default is 1.</p> </li> <li> <p> <code>target_group_health.unhealthy_state_routing.minimum_healthy_targets.percentage</code> - The minimum percentage of targets that must be healthy. If the percentage of healthy targets is below this value, send traffic to all targets, including unhealthy targets. The possible values are <code>off</code> or an integer from 1 to 100. The default is <code>off</code>.</p> </li> </ul> <p>The following attributes are supported only if the load balancer is an Application Load Balancer and the target is an instance or an IP address:</p> <ul> <li> <p> <code>load_balancing.algorithm.type</code> - The load balancing algorithm determines how the load balancer selects targets when routing requests. The value is <code>round_robin</code> or <code>least_outstanding_requests</code>. The default is <code>round_robin</code>.</p> </li> <li> <p> <code>slow_start.duration_seconds</code> - The time period, in seconds, during which a newly registered target receives an increasing share of the traffic to the target group. After this time period ends, the target receives its full share of traffic. The range is 30-900 seconds (15 minutes). The default is 0 seconds (disabled).</p> </li> <li> <p> <code>stickiness.app_cookie.cookie_name</code> - Indicates the name of the application-based cookie. Names that start with the following prefixes are not allowed: <code>AWSALB</code>, <code>AWSALBAPP</code>, and <code>AWSALBTG</code>; they're reserved for use by the load balancer.</p> </li> <li> <p> <code>stickiness.app_cookie.duration_seconds</code> - The time period, in seconds, during which requests from a client should be routed to the same target. After this time period expires, the application-based cookie is considered stale. The range is 1 second to 1 week (604800 seconds). The default value is 1 day (86400 seconds).</p> </li> <li> <p> <code>stickiness.lb_cookie.duration_seconds</code> - The time period, in seconds, during which requests from a client should be routed to the same target. After this time period expires, the load balancer-generated cookie is considered stale. The range is 1 second to 1 week (604800 seconds). The default value is 1 day (86400 seconds). </p> </li> </ul> <p>The following attribute is supported only if the load balancer is an Application Load Balancer and the target is a Lambda function:</p> <ul> <li> <p> <code>lambda.multi_value_headers.enabled</code> - Indicates whether the request and response headers that are exchanged between the load balancer and the Lambda function include arrays of values or strings. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>. If the value is <code>false</code> and the request contains a duplicate header field name or query parameter key, the load balancer uses the last value sent by the client.</p> </li> </ul> <p>The following attributes are supported only by Network Load Balancers:</p> <ul> <li> <p> <code>deregistration_delay.connection_termination.enabled</code> - Indicates whether the load balancer terminates connections at the end of the deregistration timeout. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>preserve_client_ip.enabled</code> - Indicates whether client IP preservation is enabled. The value is <code>true</code> or <code>false</code>. The default is disabled if the target group type is IP address and the target group protocol is TCP or TLS. Otherwise, the default is enabled. Client IP preservation cannot be disabled for UDP and TCP_UDP target groups.</p> </li> <li> <p> <code>proxy_protocol_v2.enabled</code> - Indicates whether Proxy Protocol version 2 is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>. </p> </li> </ul> <p>The following attributes are supported only by Gateway Load Balancers:</p> <ul> <li> <p> <code>target_failover.on_deregistration</code> - Indicates how the Gateway Load Balancer handles existing flows when a target is deregistered. The possible values are <code>rebalance</code> and <code>no_rebalance</code>. The default is <code>no_rebalance</code>. The two attributes (<code>target_failover.on_deregistration</code> and <code>target_failover.on_unhealthy</code>) can't be set independently. The value you set for both attributes must be the same. </p> </li> <li> <p> <code>target_failover.on_unhealthy</code> - Indicates how the Gateway Load Balancer handles existing flows when a target is unhealthy. The possible values are <code>rebalance</code> and <code>no_rebalance</code>. The default is <code>no_rebalance</code>. The two attributes (<code>target_failover.on_deregistration</code> and <code>target_failover.on_unhealthy</code>) cannot be set independently. The value you set for both attributes must be the same. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        TargetGroupAttributeValueSchema,
        z.any().meta({ description: 'The value of the attribute.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a target group attribute.' })
  .meta({ ref: 'TargetGroupAttribute' })

export type TargetGroupAttribute = z.infer<typeof TargetGroupAttributeSchema>

export const TargetGroupAttributesSchema = z
  .array(TargetGroupAttributeSchema)
  .meta({ ref: 'TargetGroupAttributes' })

export type TargetGroupAttributes = z.infer<typeof TargetGroupAttributesSchema>

export const DescribeTargetGroupAttributesOutputSchema = z
  .object({
    Attributes: z
      .intersection(
        TargetGroupAttributesSchema,
        z.any().meta({ description: 'Information about the target group attributes' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeTargetGroupAttributesOutput' })

export type DescribeTargetGroupAttributesOutput = z.infer<
  typeof DescribeTargetGroupAttributesOutputSchema
>

export const DescribeTargetGroupsOutputSchema = z
  .object({
    TargetGroups: z
      .intersection(
        TargetGroupsSchema,
        z.any().meta({ description: 'Information about the target groups.' }),
      )
      .exactOptional(),
    NextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeTargetGroupsOutput' })

export type DescribeTargetGroupsOutput = z.infer<typeof DescribeTargetGroupsOutputSchema>

export const TargetHealthStateEnumSchema = z
  .enum(['initial', 'healthy', 'unhealthy', 'unused', 'draining', 'unavailable'])
  .meta({ ref: 'TargetHealthStateEnum' })

export type TargetHealthStateEnum = z.infer<typeof TargetHealthStateEnumSchema>

export const TargetHealthReasonEnumSchema = z
  .enum([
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
  .meta({ ref: 'TargetHealthReasonEnum' })

export type TargetHealthReasonEnum = z.infer<typeof TargetHealthReasonEnumSchema>

export const DescriptionSchema = z.string().meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const TargetHealthSchema = z
  .object({
    State: z
      .intersection(
        TargetHealthStateEnumSchema,
        z.any().meta({ description: 'The state of the target.' }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        TargetHealthReasonEnumSchema,
        z
          .any()
          .meta({
            description:
              '<p>The reason code.</p> <p>If the target state is <code>healthy</code>, a reason code is not provided.</p> <p>If the target state is <code>initial</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Elb.RegistrationInProgress</code> - The target is in the process of being registered with the load balancer.</p> </li> <li> <p> <code>Elb.InitialHealthChecking</code> - The load balancer is still sending the target the minimum number of health checks required to determine its health status.</p> </li> </ul> <p>If the target state is <code>unhealthy</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Target.ResponseCodeMismatch</code> - The health checks did not return an expected HTTP code. Applies only to Application Load Balancers and Gateway Load Balancers.</p> </li> <li> <p> <code>Target.Timeout</code> - The health check requests timed out. Applies only to Application Load Balancers and Gateway Load Balancers.</p> </li> <li> <p> <code>Target.FailedHealthChecks</code> - The load balancer received an error while establishing a connection to the target or the target response was malformed.</p> </li> <li> <p> <code>Elb.InternalError</code> - The health checks failed due to an internal error. Applies only to Application Load Balancers.</p> </li> </ul> <p>If the target state is <code>unused</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Target.NotRegistered</code> - The target is not registered with the target group.</p> </li> <li> <p> <code>Target.NotInUse</code> - The target group is not used by any load balancer or the target is in an Availability Zone that is not enabled for its load balancer.</p> </li> <li> <p> <code>Target.InvalidState</code> - The target is in the stopped or terminated state.</p> </li> <li> <p> <code>Target.IpUnusable</code> - The target IP address is reserved for use by a load balancer.</p> </li> </ul> <p>If the target state is <code>draining</code>, the reason code can be the following value:</p> <ul> <li> <p> <code>Target.DeregistrationInProgress</code> - The target is in the process of being deregistered and the deregistration delay period has not expired.</p> </li> </ul> <p>If the target state is <code>unavailable</code>, the reason code can be the following value:</p> <ul> <li> <p> <code>Target.HealthCheckDisabled</code> - Health checks are disabled for the target group. Applies only to Application Load Balancers.</p> </li> <li> <p> <code>Elb.InternalError</code> - Target health is unavailable due to an internal error. Applies only to Network Load Balancers.</p> </li> </ul>',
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
              'A description of the target health that provides additional details. If the state is <code>healthy</code>, a description is not provided.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the current health of a target.' })
  .meta({ ref: 'TargetHealth' })

export type TargetHealth = z.infer<typeof TargetHealthSchema>

export const TargetHealthDescriptionSchema = z
  .object({
    Target: z
      .intersection(
        TargetDescriptionSchema,
        z.any().meta({ description: 'The description of the target.' }),
      )
      .exactOptional(),
    HealthCheckPort: z
      .intersection(
        HealthCheckPortSchema,
        z.any().meta({ description: 'The port to use to connect with the target.' }),
      )
      .exactOptional(),
    TargetHealth: z
      .intersection(
        TargetHealthSchema,
        z.any().meta({ description: 'The health information for the target.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the health of a target.' })
  .meta({ ref: 'TargetHealthDescription' })

export type TargetHealthDescription = z.infer<typeof TargetHealthDescriptionSchema>

export const TargetHealthDescriptionsSchema = z
  .array(TargetHealthDescriptionSchema)
  .meta({ ref: 'TargetHealthDescriptions' })

export type TargetHealthDescriptions = z.infer<typeof TargetHealthDescriptionsSchema>

export const DescribeTargetHealthOutputSchema = z
  .object({
    TargetHealthDescriptions: z
      .intersection(
        TargetHealthDescriptionsSchema,
        z.any().meta({ description: 'Information about the health of the targets.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'DescribeTargetHealthOutput' })

export type DescribeTargetHealthOutput = z.infer<typeof DescribeTargetHealthOutputSchema>

export const HealthUnavailableExceptionSchema = z.any().meta({ ref: 'HealthUnavailableException' })

export type HealthUnavailableException = z.infer<typeof HealthUnavailableExceptionSchema>

export const ModifyListenerOutputSchema = z
  .object({
    Listeners: z
      .intersection(
        ListenersSchema,
        z.any().meta({ description: 'Information about the modified listener.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ModifyListenerOutput' })

export type ModifyListenerOutput = z.infer<typeof ModifyListenerOutputSchema>

export const ModifyLoadBalancerAttributesOutputSchema = z
  .object({
    Attributes: z
      .intersection(
        LoadBalancerAttributesSchema,
        z.any().meta({ description: 'Information about the load balancer attributes.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ModifyLoadBalancerAttributesOutput' })

export type ModifyLoadBalancerAttributesOutput = z.infer<
  typeof ModifyLoadBalancerAttributesOutputSchema
>

export const ModifyRuleOutputSchema = z
  .object({
    Rules: z
      .intersection(
        RulesSchema,
        z.any().meta({ description: 'Information about the modified rule.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ModifyRuleOutput' })

export type ModifyRuleOutput = z.infer<typeof ModifyRuleOutputSchema>

export const ModifyTargetGroupOutputSchema = z
  .object({
    TargetGroups: z
      .intersection(
        TargetGroupsSchema,
        z.any().meta({ description: 'Information about the modified target group.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ModifyTargetGroupOutput' })

export type ModifyTargetGroupOutput = z.infer<typeof ModifyTargetGroupOutputSchema>

export const ModifyTargetGroupAttributesOutputSchema = z
  .object({
    Attributes: z
      .intersection(
        TargetGroupAttributesSchema,
        z.any().meta({ description: 'Information about the attributes.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'ModifyTargetGroupAttributesOutput' })

export type ModifyTargetGroupAttributesOutput = z.infer<
  typeof ModifyTargetGroupAttributesOutputSchema
>

export const RegisterTargetsOutputSchema = z.object({}).meta({ ref: 'RegisterTargetsOutput' })

export type RegisterTargetsOutput = z.infer<typeof RegisterTargetsOutputSchema>

export const RemoveListenerCertificatesOutputSchema = z
  .object({})
  .meta({ ref: 'RemoveListenerCertificatesOutput' })

export type RemoveListenerCertificatesOutput = z.infer<
  typeof RemoveListenerCertificatesOutputSchema
>

export const RemoveTagsOutputSchema = z.object({}).meta({ ref: 'RemoveTagsOutput' })

export type RemoveTagsOutput = z.infer<typeof RemoveTagsOutputSchema>

export const SetIpAddressTypeOutputSchema = z
  .object({
    IpAddressType: z
      .intersection(IpAddressTypeSchema, z.any().meta({ description: 'The IP address type.' }))
      .exactOptional(),
  })
  .meta({ ref: 'SetIpAddressTypeOutput' })

export type SetIpAddressTypeOutput = z.infer<typeof SetIpAddressTypeOutputSchema>

export const SetRulePrioritiesOutputSchema = z
  .object({
    Rules: z
      .intersection(RulesSchema, z.any().meta({ description: 'Information about the rules.' }))
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'SetRulePrioritiesOutput' })

export type SetRulePrioritiesOutput = z.infer<typeof SetRulePrioritiesOutputSchema>

export const RulePrioritySchema = z.int().min(1).max(50000).meta({ ref: 'RulePriority' })

export type RulePriority = z.infer<typeof RulePrioritySchema>

export const RulePriorityPairSchema = z
  .object({
    RuleArn: z
      .intersection(
        RuleArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
      )
      .exactOptional(),
    Priority: z
      .intersection(RulePrioritySchema, z.any().meta({ description: 'The rule priority.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the priorities for the rules for a listener.' })
  .meta({ ref: 'RulePriorityPair' })

export type RulePriorityPair = z.infer<typeof RulePriorityPairSchema>

export const SetSecurityGroupsOutputSchema = z
  .object({
    SecurityGroupIds: z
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
  .meta({ examples: [{ SecurityGroupIds: ['sg-5943793c'] }] })
  .meta({ ref: 'SetSecurityGroupsOutput' })

export type SetSecurityGroupsOutput = z.infer<typeof SetSecurityGroupsOutputSchema>

export const SetSubnetsOutputSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z.any().meta({ description: 'Information about the subnets.' }),
      )
      .exactOptional(),
    IpAddressType: z
      .intersection(
        IpAddressTypeSchema,
        z.any().meta({ description: '[Network Load Balancers] The IP address type.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        AvailabilityZones: [
          { SubnetId: 'subnet-8360a9e7', ZoneName: 'us-west-2a' },
          { SubnetId: 'subnet-b7d581c0', ZoneName: 'us-west-2b' },
        ],
      },
    ],
  })
  .meta({ ref: 'SetSubnetsOutput' })

export type SetSubnetsOutput = z.infer<typeof SetSubnetsOutputSchema>

export const AddListenerCertificatesInputSchema = z
  .object({
    ListenerArn: z.intersection(
      ListenerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ),
    Certificates: z.intersection(
      CertificateListSchema,
      z
        .any()
        .meta({
          description:
            'The certificate to add. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
        }),
    ),
  })
  .meta({ ref: 'AddListenerCertificatesInput' })

export type AddListenerCertificatesInput = z.infer<typeof AddListenerCertificatesInputSchema>

export const ResourceArnsSchema = z.array(ResourceArnSchema).meta({ ref: 'ResourceArns' })

export type ResourceArns = z.infer<typeof ResourceArnsSchema>

export const AddTagsInputSchema = z
  .object({
    ResourceArns: z.intersection(
      ResourceArnsSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
    Tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tags.' })),
  })
  .meta({ ref: 'AddTagsInput' })

export type AddTagsInput = z.infer<typeof AddTagsInputSchema>

export const AuthenticateCognitoActionAuthenticationRequestParamNameSchema = z
  .string()
  .meta({ ref: 'AuthenticateCognitoActionAuthenticationRequestParamName' })

export type AuthenticateCognitoActionAuthenticationRequestParamName = z.infer<
  typeof AuthenticateCognitoActionAuthenticationRequestParamNameSchema
>

export const AuthenticateOidcActionAuthenticationRequestParamNameSchema = z
  .string()
  .meta({ ref: 'AuthenticateOidcActionAuthenticationRequestParamName' })

export type AuthenticateOidcActionAuthenticationRequestParamName = z.infer<
  typeof AuthenticateOidcActionAuthenticationRequestParamNameSchema
>

export const CreateListenerInputSchema = z
  .object({
    LoadBalancerArn: z.intersection(
      LoadBalancerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ),
    Protocol: z
      .intersection(
        ProtocolEnumSchema,
        z
          .any()
          .meta({
            description:
              'The protocol for connections from clients to the load balancer. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, and TCP_UDP. You can’t specify the UDP or TCP_UDP protocol if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              'The port on which the load balancer is listening. You cannot specify a port for a Gateway Load Balancer.',
          }),
      )
      .exactOptional(),
    SslPolicy: z
      .intersection(
        SslPolicyNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Certificates: z
      .intersection(
        CertificateListSchema,
        z
          .any()
          .meta({
            description:
              '[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
          }),
      )
      .exactOptional(),
    DefaultActions: z.intersection(
      ActionsSchema,
      z.any().meta({ description: 'The actions for the default rule.' }),
    ),
    AlpnPolicy: z
      .intersection(
        AlpnPolicyNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to assign to the listener.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateListenerInput' })

export type CreateListenerInput = z.infer<typeof CreateListenerInputSchema>

export const SubnetsSchema = z.array(SubnetIdSchema).meta({ ref: 'Subnets' })

export type Subnets = z.infer<typeof SubnetsSchema>

export const SubnetMappingsSchema = z.array(SubnetMappingSchema).meta({ ref: 'SubnetMappings' })

export type SubnetMappings = z.infer<typeof SubnetMappingsSchema>

export const CreateLoadBalancerInputSchema = z
  .object({
    Name: z.intersection(
      LoadBalancerNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the load balancer.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, must not begin or end with a hyphen, and must not begin with "internal-".</p>',
        }),
    ),
    Subnets: z
      .intersection(
        SubnetsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both. To specify an Elastic IP address, specify subnet mappings instead of subnets.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones.</p>',
          }),
      )
      .exactOptional(),
    SubnetMappings: z
      .intersection(
        SubnetMappingsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p>',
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
              '[Application Load Balancers] The IDs of the security groups for the load balancer.',
          }),
      )
      .exactOptional(),
    Scheme: z
      .intersection(
        LoadBalancerSchemeEnumSchema,
        z
          .any()
          .meta({
            description:
              '<p>The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes. Therefore, Internet-facing load balancers can route requests from clients over the internet.</p> <p>The nodes of an internal load balancer have only private IP addresses. The DNS name of an internal load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore, internal load balancers can route requests only from clients with access to the VPC for the load balancer.</p> <p>The default is an Internet-facing load balancer.</p> <p>You cannot specify a scheme for a Gateway Load Balancer.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to assign to the load balancer.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        LoadBalancerTypeEnumSchema,
        z
          .any()
          .meta({
            description: 'The type of load balancer. The default is <code>application</code>.',
          }),
      )
      .exactOptional(),
    IpAddressType: z
      .intersection(
        IpAddressTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). ',
          }),
      )
      .exactOptional(),
    CustomerOwnedIpv4Pool: z
      .intersection(
        CustomerOwnedIpv4PoolSchema,
        z
          .any()
          .meta({
            description:
              '[Application Load Balancers on Outposts] The ID of the customer-owned address pool (CoIP pool).',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLoadBalancerInput' })

export type CreateLoadBalancerInput = z.infer<typeof CreateLoadBalancerInputSchema>

export const CreateRuleInputSchema = z
  .object({
    ListenerArn: z.intersection(
      ListenerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ),
    Conditions: z.intersection(
      RuleConditionListSchema,
      z.any().meta({ description: 'The conditions.' }),
    ),
    Priority: z.intersection(
      RulePrioritySchema,
      z
        .any()
        .meta({
          description:
            "The rule priority. A listener can't have multiple rules with the same priority.",
        }),
    ),
    Actions: z.intersection(ActionsSchema, z.any().meta({ description: 'The actions.' })),
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'The tags to assign to the rule.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateRuleInput' })

export type CreateRuleInput = z.infer<typeof CreateRuleInputSchema>

export const CreateTargetGroupInputSchema = z
  .object({
    Name: z.intersection(
      TargetGroupNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the target group.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, and must not begin or end with a hyphen.</p>',
        }),
    ),
    Protocol: z
      .intersection(
        ProtocolEnumSchema,
        z
          .any()
          .meta({
            description:
              'The protocol to use for routing traffic to the targets. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, or TCP_UDP. For Gateway Load Balancers, the supported protocol is GENEVE. A TCP_UDP listener must be associated with a TCP_UDP target group. If the target is a Lambda function, this parameter does not apply.',
          }),
      )
      .exactOptional(),
    ProtocolVersion: z
      .intersection(
        ProtocolVersionSchema,
        z
          .any()
          .meta({
            description:
              '[HTTP/HTTPS protocol] The protocol version. Specify <code>GRPC</code> to send requests to targets using gRPC. Specify <code>HTTP2</code> to send requests to targets using HTTP/2. The default is <code>HTTP1</code>, which sends requests to targets using HTTP/1.1.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              'The port on which the targets receive traffic. This port is used unless you specify a port override when registering the target. If the target is a Lambda function, this parameter does not apply. If the protocol is GENEVE, the supported port is 6081.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        VpcIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the virtual private cloud (VPC). If the target is a Lambda function, this parameter does not apply. Otherwise, this parameter is required.',
          }),
      )
      .exactOptional(),
    HealthCheckProtocol: z
      .intersection(
        ProtocolEnumSchema,
        z
          .any()
          .meta({
            description:
              'The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
          }),
      )
      .exactOptional(),
    HealthCheckPort: z
      .intersection(
        HealthCheckPortSchema,
        z
          .any()
          .meta({
            description:
              'The port the load balancer uses when performing health checks on targets. If the protocol is HTTP, HTTPS, TCP, TLS, UDP, or TCP_UDP, the default is <code>traffic-port</code>, which is the port on which each target receives traffic from the load balancer. If the protocol is GENEVE, the default is port 80.',
          }),
      )
      .exactOptional(),
    HealthCheckEnabled: z
      .intersection(
        HealthCheckEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether health checks are enabled. If the target type is <code>lambda</code>, health checks are disabled by default but can be enabled. If the target type is <code>instance</code>, <code>ip</code>, or <code>alb</code>, health checks are always enabled and cannot be disabled.',
          }),
      )
      .exactOptional(),
    HealthCheckPath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              '<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>',
          }),
      )
      .exactOptional(),
    HealthCheckIntervalSeconds: z
      .intersection(
        HealthCheckIntervalSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The approximate amount of time, in seconds, between health checks of an individual target. The range is 5-300. If the target group protocol is TCP, TLS, UDP, TCP_UDP, HTTP or HTTPS, the default is 30 seconds. If the target group protocol is GENEVE, the default is 10 seconds. If the target type is <code>lambda</code>, the default is 35 seconds.',
          }),
      )
      .exactOptional(),
    HealthCheckTimeoutSeconds: z
      .intersection(
        HealthCheckTimeoutSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, during which no response from a target means a failed health check. The range is 2–120 seconds. For target groups with a protocol of HTTP, the default is 6 seconds. For target groups with a protocol of TCP, TLS or HTTPS, the default is 10 seconds. For target groups with a protocol of GENEVE, the default is 5 seconds. If the target type is <code>lambda</code>, the default is 30 seconds.',
          }),
      )
      .exactOptional(),
    HealthyThresholdCount: z
      .intersection(
        HealthCheckThresholdCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of consecutive health check successes required before considering a target healthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 5. For target groups with a protocol of GENEVE, the default is 5. If the target type is <code>lambda</code>, the default is 5.',
          }),
      )
      .exactOptional(),
    UnhealthyThresholdCount: z
      .intersection(
        HealthCheckThresholdCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of consecutive health check failures required before considering a target unhealthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 2. For target groups with a protocol of GENEVE, the default is 2. If the target type is <code>lambda</code>, the default is 5.',
          }),
      )
      .exactOptional(),
    Matcher: z
      .intersection(
        MatcherSchema,
        z
          .any()
          .meta({
            description:
              '[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.',
          }),
      )
      .exactOptional(),
    TargetType: z
      .intersection(
        TargetTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of target that you must specify when registering targets with this target group. You can't specify targets for a target group using more than one target type.</p> <ul> <li> <p> <code>instance</code> - Register targets by instance ID. This is the default value.</p> </li> <li> <p> <code>ip</code> - Register targets by IP address. You can specify IP addresses from the subnets of the virtual private cloud (VPC) for the target group, the RFC 1918 range (10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16), and the RFC 6598 range (100.64.0.0/10). You can't specify publicly routable IP addresses.</p> </li> <li> <p> <code>lambda</code> - Register a single Lambda function as a target.</p> </li> <li> <p> <code>alb</code> - Register a single Application Load Balancer as a target.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags to assign to the target group.' }),
      )
      .exactOptional(),
    IpAddressType: z
      .intersection(
        TargetGroupIpAddressTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              'The type of IP address used for this target group. The possible values are <code>ipv4</code> and <code>ipv6</code>. This is an optional parameter. If not specified, the IP address type defaults to <code>ipv4</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateTargetGroupInput' })

export type CreateTargetGroupInput = z.infer<typeof CreateTargetGroupInputSchema>

export const DeleteListenerInputSchema = z
  .object({
    ListenerArn: z.intersection(
      ListenerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ),
  })
  .meta({ ref: 'DeleteListenerInput' })

export type DeleteListenerInput = z.infer<typeof DeleteListenerInputSchema>

export const DeleteLoadBalancerInputSchema = z
  .object({
    LoadBalancerArn: z.intersection(
      LoadBalancerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ),
  })
  .meta({ ref: 'DeleteLoadBalancerInput' })

export type DeleteLoadBalancerInput = z.infer<typeof DeleteLoadBalancerInputSchema>

export const DeleteRuleInputSchema = z
  .object({
    RuleArn: z.intersection(
      RuleArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    ),
  })
  .meta({ ref: 'DeleteRuleInput' })

export type DeleteRuleInput = z.infer<typeof DeleteRuleInputSchema>

export const DeleteTargetGroupInputSchema = z
  .object({
    TargetGroupArn: z.intersection(
      TargetGroupArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ),
  })
  .meta({ ref: 'DeleteTargetGroupInput' })

export type DeleteTargetGroupInput = z.infer<typeof DeleteTargetGroupInputSchema>

export const TargetDescriptionsSchema = z
  .array(TargetDescriptionSchema)
  .meta({ ref: 'TargetDescriptions' })

export type TargetDescriptions = z.infer<typeof TargetDescriptionsSchema>

export const DeregisterTargetsInputSchema = z
  .object({
    TargetGroupArn: z.intersection(
      TargetGroupArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ),
    Targets: z.intersection(
      TargetDescriptionsSchema,
      z
        .any()
        .meta({
          description:
            'The targets. If you specified a port override when you registered a target, you must specify both the target ID and the port when you deregister it.',
        }),
    ),
  })
  .meta({ ref: 'DeregisterTargetsInput' })

export type DeregisterTargetsInput = z.infer<typeof DeregisterTargetsInputSchema>

export const PageSizeSchema = z.int().min(1).max(400).meta({ ref: 'PageSize' })

export type PageSize = z.infer<typeof PageSizeSchema>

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

export const DescribeListenerCertificatesInputSchema = z
  .object({
    ListenerArn: z.intersection(
      ListenerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Names (ARN) of the listener.' }),
    ),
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
  .meta({ ref: 'DescribeListenerCertificatesInput' })

export type DescribeListenerCertificatesInput = z.infer<
  typeof DescribeListenerCertificatesInputSchema
>

export const ListenerArnsSchema = z.array(ListenerArnSchema).meta({ ref: 'ListenerArns' })

export type ListenerArns = z.infer<typeof ListenerArnsSchema>

export const DescribeListenersInputSchema = z
  .object({
    LoadBalancerArn: z
      .intersection(
        LoadBalancerArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
      )
      .exactOptional(),
    ListenerArns: z
      .intersection(
        ListenerArnsSchema,
        z.any().meta({ description: 'The Amazon Resource Names (ARN) of the listeners.' }),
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
        z.any().meta({ description: 'The maximum number of results to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeListenersInput' })

export type DescribeListenersInput = z.infer<typeof DescribeListenersInputSchema>

export const DescribeLoadBalancerAttributesInputSchema = z
  .object({
    LoadBalancerArn: z.intersection(
      LoadBalancerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ),
  })
  .meta({ ref: 'DescribeLoadBalancerAttributesInput' })

export type DescribeLoadBalancerAttributesInput = z.infer<
  typeof DescribeLoadBalancerAttributesInputSchema
>

export const LoadBalancerNamesSchema = z
  .array(LoadBalancerNameSchema)
  .meta({ ref: 'LoadBalancerNames' })

export type LoadBalancerNames = z.infer<typeof LoadBalancerNamesSchema>

export const DescribeLoadBalancersInputSchema = z
  .object({
    LoadBalancerArns: z
      .intersection(
        LoadBalancerArnsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARN) of the load balancers. You can specify up to 20 load balancers in a single call.',
          }),
      )
      .exactOptional(),
    Names: z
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
        z.any().meta({ description: 'The maximum number of results to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeLoadBalancersInput' })

export type DescribeLoadBalancersInput = z.infer<typeof DescribeLoadBalancersInputSchema>

export const RuleArnsSchema = z.array(RuleArnSchema).meta({ ref: 'RuleArns' })

export type RuleArns = z.infer<typeof RuleArnsSchema>

export const DescribeRulesInputSchema = z
  .object({
    ListenerArn: z
      .intersection(
        ListenerArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
      )
      .exactOptional(),
    RuleArns: z
      .intersection(
        RuleArnsSchema,
        z.any().meta({ description: 'The Amazon Resource Names (ARN) of the rules.' }),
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
        z.any().meta({ description: 'The maximum number of results to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRulesInput' })

export type DescribeRulesInput = z.infer<typeof DescribeRulesInputSchema>

export const SslPolicyNamesSchema = z.array(SslPolicyNameSchema).meta({ ref: 'SslPolicyNames' })

export type SslPolicyNames = z.infer<typeof SslPolicyNamesSchema>

export const DescribeSSLPoliciesInputSchema = z
  .object({
    Names: z
      .intersection(
        SslPolicyNamesSchema,
        z.any().meta({ description: 'The names of the policies.' }),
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
        z.any().meta({ description: 'The maximum number of results to return with this call.' }),
      )
      .exactOptional(),
    LoadBalancerType: z
      .intersection(
        LoadBalancerTypeEnumSchema,
        z
          .any()
          .meta({
            description:
              ' The type of load balancer. The default lists the SSL policies for all load balancers.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeSSLPoliciesInput' })

export type DescribeSSLPoliciesInput = z.infer<typeof DescribeSSLPoliciesInputSchema>

export const DescribeTagsInputSchema = z
  .object({
    ResourceArns: z.intersection(
      ResourceArnsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Names (ARN) of the resources. You can specify up to 20 resources in a single call.',
        }),
    ),
  })
  .meta({ ref: 'DescribeTagsInput' })

export type DescribeTagsInput = z.infer<typeof DescribeTagsInputSchema>

export const DescribeTargetGroupAttributesInputSchema = z
  .object({
    TargetGroupArn: z.intersection(
      TargetGroupArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ),
  })
  .meta({ ref: 'DescribeTargetGroupAttributesInput' })

export type DescribeTargetGroupAttributesInput = z.infer<
  typeof DescribeTargetGroupAttributesInputSchema
>

export const TargetGroupArnsSchema = z.array(TargetGroupArnSchema).meta({ ref: 'TargetGroupArns' })

export type TargetGroupArns = z.infer<typeof TargetGroupArnsSchema>

export const TargetGroupNamesSchema = z
  .array(TargetGroupNameSchema)
  .meta({ ref: 'TargetGroupNames' })

export type TargetGroupNames = z.infer<typeof TargetGroupNamesSchema>

export const DescribeTargetGroupsInputSchema = z
  .object({
    LoadBalancerArn: z
      .intersection(
        LoadBalancerArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
      )
      .exactOptional(),
    TargetGroupArns: z
      .intersection(
        TargetGroupArnsSchema,
        z.any().meta({ description: 'The Amazon Resource Names (ARN) of the target groups.' }),
      )
      .exactOptional(),
    Names: z
      .intersection(
        TargetGroupNamesSchema,
        z.any().meta({ description: 'The names of the target groups.' }),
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
        z.any().meta({ description: 'The maximum number of results to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeTargetGroupsInput' })

export type DescribeTargetGroupsInput = z.infer<typeof DescribeTargetGroupsInputSchema>

export const DescribeTargetHealthInputSchema = z
  .object({
    TargetGroupArn: z.intersection(
      TargetGroupArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ),
    Targets: z
      .intersection(TargetDescriptionsSchema, z.any().meta({ description: 'The targets.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeTargetHealthInput' })

export type DescribeTargetHealthInput = z.infer<typeof DescribeTargetHealthInputSchema>

export const ModifyListenerInputSchema = z
  .object({
    ListenerArn: z.intersection(
      ListenerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ),
    Port: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              'The port for connections from clients to the load balancer. You cannot specify a port for a Gateway Load Balancer.',
          }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        ProtocolEnumSchema,
        z
          .any()
          .meta({
            description:
              'The protocol for connections from clients to the load balancer. Application Load Balancers support the HTTP and HTTPS protocols. Network Load Balancers support the TCP, TLS, UDP, and TCP_UDP protocols. You can’t change the protocol to UDP or TCP_UDP if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.',
          }),
      )
      .exactOptional(),
    SslPolicy: z
      .intersection(
        SslPolicyNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Certificates: z
      .intersection(
        CertificateListSchema,
        z
          .any()
          .meta({
            description:
              '[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
          }),
      )
      .exactOptional(),
    DefaultActions: z
      .intersection(
        ActionsSchema,
        z.any().meta({ description: 'The actions for the default rule.' }),
      )
      .exactOptional(),
    AlpnPolicy: z
      .intersection(
        AlpnPolicyNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyListenerInput' })

export type ModifyListenerInput = z.infer<typeof ModifyListenerInputSchema>

export const ModifyLoadBalancerAttributesInputSchema = z
  .object({
    LoadBalancerArn: z.intersection(
      LoadBalancerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ),
    Attributes: z.intersection(
      LoadBalancerAttributesSchema,
      z.any().meta({ description: 'The load balancer attributes.' }),
    ),
  })
  .meta({ ref: 'ModifyLoadBalancerAttributesInput' })

export type ModifyLoadBalancerAttributesInput = z.infer<
  typeof ModifyLoadBalancerAttributesInputSchema
>

export const ModifyRuleInputSchema = z
  .object({
    RuleArn: z.intersection(
      RuleArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    ),
    Conditions: z
      .intersection(RuleConditionListSchema, z.any().meta({ description: 'The conditions.' }))
      .exactOptional(),
    Actions: z
      .intersection(ActionsSchema, z.any().meta({ description: 'The actions.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ModifyRuleInput' })

export type ModifyRuleInput = z.infer<typeof ModifyRuleInputSchema>

export const ModifyTargetGroupAttributesInputSchema = z
  .object({
    TargetGroupArn: z.intersection(
      TargetGroupArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ),
    Attributes: z.intersection(
      TargetGroupAttributesSchema,
      z.any().meta({ description: 'The attributes.' }),
    ),
  })
  .meta({ ref: 'ModifyTargetGroupAttributesInput' })

export type ModifyTargetGroupAttributesInput = z.infer<
  typeof ModifyTargetGroupAttributesInputSchema
>

export const ModifyTargetGroupInputSchema = z
  .object({
    TargetGroupArn: z.intersection(
      TargetGroupArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ),
    HealthCheckProtocol: z
      .intersection(
        ProtocolEnumSchema,
        z
          .any()
          .meta({
            description:
              'The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. It is supported for health checks only if the protocol of the target group is TCP, TLS, UDP, or TCP_UDP. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
          }),
      )
      .exactOptional(),
    HealthCheckPort: z
      .intersection(
        HealthCheckPortSchema,
        z
          .any()
          .meta({
            description:
              'The port the load balancer uses when performing health checks on targets.',
          }),
      )
      .exactOptional(),
    HealthCheckPath: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              '<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>',
          }),
      )
      .exactOptional(),
    HealthCheckEnabled: z
      .intersection(
        HealthCheckEnabledSchema,
        z.any().meta({ description: 'Indicates whether health checks are enabled.' }),
      )
      .exactOptional(),
    HealthCheckIntervalSeconds: z
      .intersection(
        HealthCheckIntervalSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The approximate amount of time, in seconds, between health checks of an individual target.',
          }),
      )
      .exactOptional(),
    HealthCheckTimeoutSeconds: z
      .intersection(
        HealthCheckTimeoutSecondsSchema,
        z
          .any()
          .meta({
            description:
              '[HTTP/HTTPS health checks] The amount of time, in seconds, during which no response means a failed health check.',
          }),
      )
      .exactOptional(),
    HealthyThresholdCount: z
      .intersection(
        HealthCheckThresholdCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of consecutive health checks successes required before considering an unhealthy target healthy.',
          }),
      )
      .exactOptional(),
    UnhealthyThresholdCount: z
      .intersection(
        HealthCheckThresholdCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of consecutive health check failures required before considering the target unhealthy.',
          }),
      )
      .exactOptional(),
    Matcher: z
      .intersection(
        MatcherSchema,
        z
          .any()
          .meta({
            description:
              '[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ModifyTargetGroupInput' })

export type ModifyTargetGroupInput = z.infer<typeof ModifyTargetGroupInputSchema>

export const RegisterTargetsInputSchema = z
  .object({
    TargetGroupArn: z.intersection(
      TargetGroupArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target group.' }),
    ),
    Targets: z.intersection(
      TargetDescriptionsSchema,
      z.any().meta({ description: 'The targets.' }),
    ),
  })
  .meta({ ref: 'RegisterTargetsInput' })

export type RegisterTargetsInput = z.infer<typeof RegisterTargetsInputSchema>

export const RemoveListenerCertificatesInputSchema = z
  .object({
    ListenerArn: z.intersection(
      ListenerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ),
    Certificates: z.intersection(
      CertificateListSchema,
      z
        .any()
        .meta({
          description:
            'The certificate to remove. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
        }),
    ),
  })
  .meta({ ref: 'RemoveListenerCertificatesInput' })

export type RemoveListenerCertificatesInput = z.infer<typeof RemoveListenerCertificatesInputSchema>

export const TagKeysSchema = z.array(TagKeySchema).meta({ ref: 'TagKeys' })

export type TagKeys = z.infer<typeof TagKeysSchema>

export const RemoveTagsInputSchema = z
  .object({
    ResourceArns: z.intersection(
      ResourceArnsSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
    TagKeys: z.intersection(
      TagKeysSchema,
      z.any().meta({ description: 'The tag keys for the tags to remove.' }),
    ),
  })
  .meta({ ref: 'RemoveTagsInput' })

export type RemoveTagsInput = z.infer<typeof RemoveTagsInputSchema>

export const RulePriorityListSchema = z
  .array(RulePriorityPairSchema)
  .meta({ ref: 'RulePriorityList' })

export type RulePriorityList = z.infer<typeof RulePriorityListSchema>

export const SetIpAddressTypeInputSchema = z
  .object({
    LoadBalancerArn: z.intersection(
      LoadBalancerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ),
    IpAddressType: z.intersection(
      IpAddressTypeSchema,
      z
        .any()
        .meta({
          description:
            'The IP address type. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener.',
        }),
    ),
  })
  .meta({ ref: 'SetIpAddressTypeInput' })

export type SetIpAddressTypeInput = z.infer<typeof SetIpAddressTypeInputSchema>

export const SetRulePrioritiesInputSchema = z
  .object({
    RulePriorities: z.intersection(
      RulePriorityListSchema,
      z.any().meta({ description: 'The rule priorities.' }),
    ),
  })
  .meta({ ref: 'SetRulePrioritiesInput' })

export type SetRulePrioritiesInput = z.infer<typeof SetRulePrioritiesInputSchema>

export const SetSecurityGroupsInputSchema = z
  .object({
    LoadBalancerArn: z.intersection(
      LoadBalancerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ),
    SecurityGroups: z.intersection(
      SecurityGroupsSchema,
      z.any().meta({ description: 'The IDs of the security groups.' }),
    ),
  })
  .meta({ ref: 'SetSecurityGroupsInput' })

export type SetSecurityGroupsInput = z.infer<typeof SetSecurityGroupsInputSchema>

export const SetSubnetsInputSchema = z
  .object({
    LoadBalancerArn: z.intersection(
      LoadBalancerArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
    ),
    Subnets: z
      .intersection(
        SubnetsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p>',
          }),
      )
      .exactOptional(),
    SubnetMappings: z
      .intersection(
        SubnetMappingsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p>',
          }),
      )
      .exactOptional(),
    IpAddressType: z
      .intersection(
        IpAddressTypeSchema,
        z
          .any()
          .meta({
            description:
              '[Network Load Balancers] The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener. .',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SetSubnetsInput' })

export type SetSubnetsInput = z.infer<typeof SetSubnetsInputSchema>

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
