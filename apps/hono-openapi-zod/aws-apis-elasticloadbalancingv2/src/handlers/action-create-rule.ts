import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ListenerArn: z.string(),
        Conditions: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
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
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(StringValueSchema),
                    ),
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
                    z
                      .object({
                        Values: z
                          .intersection(
                            z.preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(StringValueSchema),
                            ),
                            z
                              .any()
                              .meta({
                                description:
                                  '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
                              }),
                          )
                          .exactOptional(),
                      })
                      .meta({ description: 'Information about a host header condition.' }),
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
                    z
                      .object({
                        Values: z
                          .intersection(
                            z.preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(StringValueSchema),
                            ),
                            z
                              .any()
                              .meta({
                                description:
                                  '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
                              }),
                          )
                          .exactOptional(),
                      })
                      .meta({ description: 'Information about a path pattern condition.' }),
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
                    z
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
                            z.preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(StringValueSchema),
                            ),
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
                      }),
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
                    z
                      .object({
                        Values: z
                          .intersection(
                            z.preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(QueryStringKeyValuePairSchema),
                            ),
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
                      }),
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
                    z
                      .object({
                        Values: z
                          .intersection(
                            z.preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(StringValueSchema),
                            ),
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
                      }),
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
                    z
                      .object({
                        Values: z
                          .intersection(
                            z.preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(StringValueSchema),
                            ),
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
                      }),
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
              }),
          ),
        ),
        Priority: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        ),
        Actions: z.preprocess(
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
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema).min(1),
          )
          .exactOptional(),
        Action: z.literal('CreateRule'),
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
    validator(
      'query',
      z.object({ Action: z.literal('CreateRule'), Version: z.literal('2015-12-01') }),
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
