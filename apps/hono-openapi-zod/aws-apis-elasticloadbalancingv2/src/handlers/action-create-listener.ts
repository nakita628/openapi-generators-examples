import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TooManyCertificatesExceptionSchema,
  CertificateNotFoundExceptionSchema,
  TagSchema,
  TooManyTagsExceptionSchema,
  LoadBalancerNotFoundExceptionSchema,
  TargetGroupNotFoundExceptionSchema,
  CreateListenerOutputSchema,
  AlpnPolicyValueSchema,
  DuplicateListenerExceptionSchema,
  TooManyListenersExceptionSchema,
  TargetGroupAssociationLimitExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  IncompatibleProtocolsExceptionSchema,
  SSLPolicyNotFoundExceptionSchema,
  UnsupportedProtocolExceptionSchema,
  TooManyRegistrationsForTargetIdExceptionSchema,
  TooManyTargetsExceptionSchema,
  TooManyActionsExceptionSchema,
  InvalidLoadBalancerActionExceptionSchema,
  TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema,
  ALPNPolicyNotSupportedExceptionSchema,
  TargetGroupArnSchema,
  ActionTypeEnumSchema,
  RedirectActionConfigSchema,
  FixedResponseActionConfigSchema,
  AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema,
  AuthenticateCognitoActionConditionalBehaviorEnumSchema,
  AuthenticateCognitoActionUserPoolArnSchema,
  AuthenticateCognitoActionUserPoolClientIdSchema,
  AuthenticateCognitoActionUserPoolDomainSchema,
  AuthenticateCognitoActionSessionCookieNameSchema,
  AuthenticateCognitoActionScopeSchema,
  AuthenticateOidcActionAuthenticationRequestExtraParamsSchema,
  AuthenticateOidcActionAuthorizationEndpointSchema,
  AuthenticateOidcActionClientIdSchema,
  AuthenticateOidcActionClientSecretSchema,
  AuthenticateOidcActionConditionalBehaviorEnumSchema,
  AuthenticateOidcActionIssuerSchema,
  AuthenticateOidcActionTokenEndpointSchema,
  AuthenticateOidcActionUserInfoEndpointSchema,
  AuthenticateOidcActionSessionCookieNameSchema,
  AuthenticateOidcActionScopeSchema,
  CertificateArnSchema,
} from '../components'

export const actionCreateListenerHandler = new Hono()
  .get(
    '/#Action=CreateListener',
    describeRoute({
      operationId: 'GET_CreateListener',
      description:
        '<p>Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html">Listeners for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html">Listeners for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-listeners.html">Listeners for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple listeners with the same settings, each call succeeds.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateListenerOutputSchema) } },
        },
        '480': {
          description: 'DuplicateListenerException',
          content: { 'text/xml': { schema: resolver(DuplicateListenerExceptionSchema) } },
        },
        '481': {
          description: 'TooManyListenersException',
          content: { 'text/xml': { schema: resolver(TooManyListenersExceptionSchema) } },
        },
        '482': {
          description: 'TooManyCertificatesException',
          content: { 'text/xml': { schema: resolver(TooManyCertificatesExceptionSchema) } },
        },
        '483': {
          description: 'LoadBalancerNotFoundException',
          content: { 'text/xml': { schema: resolver(LoadBalancerNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'TargetGroupAssociationLimitException',
          content: { 'text/xml': { schema: resolver(TargetGroupAssociationLimitExceptionSchema) } },
        },
        '486': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '487': {
          description: 'IncompatibleProtocolsException',
          content: { 'text/xml': { schema: resolver(IncompatibleProtocolsExceptionSchema) } },
        },
        '488': {
          description: 'SSLPolicyNotFoundException',
          content: { 'text/xml': { schema: resolver(SSLPolicyNotFoundExceptionSchema) } },
        },
        '489': {
          description: 'CertificateNotFoundException',
          content: { 'text/xml': { schema: resolver(CertificateNotFoundExceptionSchema) } },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: { 'text/xml': { schema: resolver(UnsupportedProtocolExceptionSchema) } },
        },
        '491': {
          description: 'TooManyRegistrationsForTargetIdException',
          content: {
            'text/xml': { schema: resolver(TooManyRegistrationsForTargetIdExceptionSchema) },
          },
        },
        '492': {
          description: 'TooManyTargetsException',
          content: { 'text/xml': { schema: resolver(TooManyTargetsExceptionSchema) } },
        },
        '493': {
          description: 'TooManyActionsException',
          content: { 'text/xml': { schema: resolver(TooManyActionsExceptionSchema) } },
        },
        '494': {
          description: 'InvalidLoadBalancerActionException',
          content: { 'text/xml': { schema: resolver(InvalidLoadBalancerActionExceptionSchema) } },
        },
        '495': {
          description: 'TooManyUniqueTargetGroupsPerLoadBalancerException',
          content: {
            'text/xml': {
              schema: resolver(TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema),
            },
          },
        },
        '496': {
          description: 'ALPNPolicyNotSupportedException',
          content: { 'text/xml': { schema: resolver(ALPNPolicyNotSupportedExceptionSchema) } },
        },
        '497': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        LoadBalancerArn: z.string(),
        Protocol: z
          .enum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'])
          .exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(65535),
          )
          .exactOptional(),
        SslPolicy: z.string().exactOptional(),
        Certificates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  CertificateArn: z
                    .intersection(
                      CertificateArnSchema,
                      z
                        .any()
                        .meta({
                          description: 'The Amazon Resource Name (ARN) of the certificate.',
                        }),
                    )
                    .exactOptional(),
                  IsDefault: z
                    .intersection(
                      z.stringbool(),
                      z
                        .any()
                        .meta({
                          description:
                            'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                        }),
                    )
                    .exactOptional(),
                })
                .meta({ description: 'Information about an SSL server certificate.' }),
            ),
          )
          .exactOptional(),
        DefaultActions: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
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
                    z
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
                            z.stringbool(),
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
                      }),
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
                    z
                      .object({
                        UserPoolArn: z.intersection(
                          AuthenticateCognitoActionUserPoolArnSchema,
                          z
                            .any()
                            .meta({
                              description:
                                'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                            }),
                        ),
                        UserPoolClientId: z.intersection(
                          AuthenticateCognitoActionUserPoolClientIdSchema,
                          z
                            .any()
                            .meta({
                              description: 'The ID of the Amazon Cognito user pool client.',
                            }),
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
                      }),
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
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1).max(50000),
                    ),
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
                    z
                      .object({
                        TargetGroups: z
                          .intersection(
                            z.preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z
                                  .object({
                                    TargetGroupArn: z
                                      .intersection(
                                        TargetGroupArnSchema,
                                        z
                                          .any()
                                          .meta({
                                            description:
                                              'The Amazon Resource Name (ARN) of the target group.',
                                          }),
                                      )
                                      .exactOptional(),
                                    Weight: z
                                      .intersection(
                                        z.preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        ),
                                        z
                                          .any()
                                          .meta({
                                            description: 'The weight. The range is 0 to 999.',
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                                  }),
                              ),
                            ),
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
                            z
                              .object({
                                Enabled: z
                                  .intersection(
                                    z.stringbool(),
                                    z
                                      .any()
                                      .meta({
                                        description:
                                          'Indicates whether target group stickiness is enabled.',
                                      }),
                                  )
                                  .exactOptional(),
                                DurationSeconds: z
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
                                          'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                                      }),
                                  )
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Information about the target group stickiness for a rule.',
                              }),
                            z
                              .any()
                              .meta({ description: 'The target group stickiness for the rule.' }),
                          )
                          .exactOptional(),
                      })
                      .meta({ description: 'Information about a forward action.' }),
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
              }),
          ),
        ),
        AlpnPolicy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AlpnPolicyValueSchema),
          )
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema).min(1),
          )
          .exactOptional(),
        Action: z.literal('CreateListener'),
        Version: z.literal('2015-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateListener',
    describeRoute({
      operationId: 'POST_CreateListener',
      description:
        '<p>Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html">Listeners for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html">Listeners for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-listeners.html">Listeners for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple listeners with the same settings, each call succeeds.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateListenerOutputSchema) } },
        },
        '480': {
          description: 'DuplicateListenerException',
          content: { 'text/xml': { schema: resolver(DuplicateListenerExceptionSchema) } },
        },
        '481': {
          description: 'TooManyListenersException',
          content: { 'text/xml': { schema: resolver(TooManyListenersExceptionSchema) } },
        },
        '482': {
          description: 'TooManyCertificatesException',
          content: { 'text/xml': { schema: resolver(TooManyCertificatesExceptionSchema) } },
        },
        '483': {
          description: 'LoadBalancerNotFoundException',
          content: { 'text/xml': { schema: resolver(LoadBalancerNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'TargetGroupAssociationLimitException',
          content: { 'text/xml': { schema: resolver(TargetGroupAssociationLimitExceptionSchema) } },
        },
        '486': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '487': {
          description: 'IncompatibleProtocolsException',
          content: { 'text/xml': { schema: resolver(IncompatibleProtocolsExceptionSchema) } },
        },
        '488': {
          description: 'SSLPolicyNotFoundException',
          content: { 'text/xml': { schema: resolver(SSLPolicyNotFoundExceptionSchema) } },
        },
        '489': {
          description: 'CertificateNotFoundException',
          content: { 'text/xml': { schema: resolver(CertificateNotFoundExceptionSchema) } },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: { 'text/xml': { schema: resolver(UnsupportedProtocolExceptionSchema) } },
        },
        '491': {
          description: 'TooManyRegistrationsForTargetIdException',
          content: {
            'text/xml': { schema: resolver(TooManyRegistrationsForTargetIdExceptionSchema) },
          },
        },
        '492': {
          description: 'TooManyTargetsException',
          content: { 'text/xml': { schema: resolver(TooManyTargetsExceptionSchema) } },
        },
        '493': {
          description: 'TooManyActionsException',
          content: { 'text/xml': { schema: resolver(TooManyActionsExceptionSchema) } },
        },
        '494': {
          description: 'InvalidLoadBalancerActionException',
          content: { 'text/xml': { schema: resolver(InvalidLoadBalancerActionExceptionSchema) } },
        },
        '495': {
          description: 'TooManyUniqueTargetGroupsPerLoadBalancerException',
          content: {
            'text/xml': {
              schema: resolver(TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema),
            },
          },
        },
        '496': {
          description: 'ALPNPolicyNotSupportedException',
          content: { 'text/xml': { schema: resolver(ALPNPolicyNotSupportedExceptionSchema) } },
        },
        '497': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateListener'), Version: z.literal('2015-12-01') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
