import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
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
                  AuthorizationEndpoint: type(
                    AuthenticateOidcActionAuthorizationEndpointSchema,
                  ).and(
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
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'CreateListener'", Version: "'2015-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
