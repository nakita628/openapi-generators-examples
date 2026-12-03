import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListenerNotFoundExceptionSchema,
  TagSchema,
  TooManyTagsExceptionSchema,
  TargetGroupNotFoundExceptionSchema,
  TargetGroupAssociationLimitExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  IncompatibleProtocolsExceptionSchema,
  UnsupportedProtocolExceptionSchema,
  TooManyRegistrationsForTargetIdExceptionSchema,
  TooManyTargetsExceptionSchema,
  TooManyActionsExceptionSchema,
  InvalidLoadBalancerActionExceptionSchema,
  TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema,
  CreateRuleOutputSchema,
  PriorityInUseExceptionSchema,
  TooManyTargetGroupsExceptionSchema,
  TooManyRulesExceptionSchema,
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
  ConditionFieldNameSchema,
  HttpHeaderConditionNameSchema,
  StringValueSchema,
  QueryStringKeyValuePairSchema,
} from '../components'

export const actionCreateRuleHandler = new Hono()
  .get(
    '/#Action=CreateRule',
    describeRoute({
      operationId: 'GET_CreateRule',
      description:
        '<p>Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer.</p> <p>Each rule consists of a priority, one or more actions, and one or more conditions. Rules are evaluated in priority order, from the lowest value to the highest value. When the conditions for a rule are met, its actions are performed. If the conditions for no rules are met, the actions for the default rule are performed. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#listener-rules">Listener rules</a> in the <i>Application Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateRuleOutputSchema) } },
        },
        '480': {
          description: 'PriorityInUseException',
          content: { 'text/xml': { schema: resolver(PriorityInUseExceptionSchema) } },
        },
        '481': {
          description: 'TooManyTargetGroupsException',
          content: { 'text/xml': { schema: resolver(TooManyTargetGroupsExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRulesException',
          content: { 'text/xml': { schema: resolver(TooManyRulesExceptionSchema) } },
        },
        '483': {
          description: 'TargetGroupAssociationLimitException',
          content: { 'text/xml': { schema: resolver(TargetGroupAssociationLimitExceptionSchema) } },
        },
        '484': {
          description: 'IncompatibleProtocolsException',
          content: { 'text/xml': { schema: resolver(IncompatibleProtocolsExceptionSchema) } },
        },
        '485': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '486': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '487': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '488': {
          description: 'TooManyRegistrationsForTargetIdException',
          content: {
            'text/xml': { schema: resolver(TooManyRegistrationsForTargetIdExceptionSchema) },
          },
        },
        '489': {
          description: 'TooManyTargetsException',
          content: { 'text/xml': { schema: resolver(TooManyTargetsExceptionSchema) } },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: { 'text/xml': { schema: resolver(UnsupportedProtocolExceptionSchema) } },
        },
        '491': {
          description: 'TooManyActionsException',
          content: { 'text/xml': { schema: resolver(TooManyActionsExceptionSchema) } },
        },
        '492': {
          description: 'InvalidLoadBalancerActionException',
          content: { 'text/xml': { schema: resolver(InvalidLoadBalancerActionExceptionSchema) } },
        },
        '493': {
          description: 'TooManyUniqueTargetGroupsPerLoadBalancerException',
          content: {
            'text/xml': {
              schema: resolver(TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema),
            },
          },
        },
        '494': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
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
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        ),
        Action: "'CreateRule'",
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
    '/#Action=CreateRule',
    describeRoute({
      operationId: 'POST_CreateRule',
      description:
        '<p>Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer.</p> <p>Each rule consists of a priority, one or more actions, and one or more conditions. Rules are evaluated in priority order, from the lowest value to the highest value. When the conditions for a rule are met, its actions are performed. If the conditions for no rules are met, the actions for the default rule are performed. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#listener-rules">Listener rules</a> in the <i>Application Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateRuleOutputSchema) } },
        },
        '480': {
          description: 'PriorityInUseException',
          content: { 'text/xml': { schema: resolver(PriorityInUseExceptionSchema) } },
        },
        '481': {
          description: 'TooManyTargetGroupsException',
          content: { 'text/xml': { schema: resolver(TooManyTargetGroupsExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRulesException',
          content: { 'text/xml': { schema: resolver(TooManyRulesExceptionSchema) } },
        },
        '483': {
          description: 'TargetGroupAssociationLimitException',
          content: { 'text/xml': { schema: resolver(TargetGroupAssociationLimitExceptionSchema) } },
        },
        '484': {
          description: 'IncompatibleProtocolsException',
          content: { 'text/xml': { schema: resolver(IncompatibleProtocolsExceptionSchema) } },
        },
        '485': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '486': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '487': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '488': {
          description: 'TooManyRegistrationsForTargetIdException',
          content: {
            'text/xml': { schema: resolver(TooManyRegistrationsForTargetIdExceptionSchema) },
          },
        },
        '489': {
          description: 'TooManyTargetsException',
          content: { 'text/xml': { schema: resolver(TooManyTargetsExceptionSchema) } },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: { 'text/xml': { schema: resolver(UnsupportedProtocolExceptionSchema) } },
        },
        '491': {
          description: 'TooManyActionsException',
          content: { 'text/xml': { schema: resolver(TooManyActionsExceptionSchema) } },
        },
        '492': {
          description: 'InvalidLoadBalancerActionException',
          content: { 'text/xml': { schema: resolver(InvalidLoadBalancerActionExceptionSchema) } },
        },
        '493': {
          description: 'TooManyUniqueTargetGroupsPerLoadBalancerException',
          content: {
            'text/xml': {
              schema: resolver(TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema),
            },
          },
        },
        '494': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateRule'", Version: "'2015-12-01'" })),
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
