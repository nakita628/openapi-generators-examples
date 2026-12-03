import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        LoadBalancerArn: v.string(),
        Protocol: v.optional(
          v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
        ),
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
    ),
    validator(
      'header',
      v.partial(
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
      v.object({ Action: v.literal('CreateListener'), Version: v.literal('2015-12-01') }),
    ),
    validator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
