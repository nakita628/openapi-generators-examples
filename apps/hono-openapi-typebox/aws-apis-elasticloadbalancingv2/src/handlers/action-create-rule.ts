import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  RuleConditionSchema,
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
} from '../components'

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
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(CreateRuleOutputSchema)) } },
        },
        '480': {
          description: 'PriorityInUseException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(PriorityInUseExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyTargetGroupsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyTargetGroupsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRulesException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyRulesExceptionSchema)) },
          },
        },
        '483': {
          description: 'TargetGroupAssociationLimitException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TargetGroupAssociationLimitExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'IncompatibleProtocolsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(IncompatibleProtocolsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ListenerNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ListenerNotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'TargetGroupNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TargetGroupNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'TooManyRegistrationsForTargetIdException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyRegistrationsForTargetIdExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'TooManyTargetsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyTargetsExceptionSchema)) },
          },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnsupportedProtocolExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'TooManyActionsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyActionsExceptionSchema)) },
          },
        },
        '492': {
          description: 'InvalidLoadBalancerActionException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidLoadBalancerActionExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'TooManyUniqueTargetGroupsPerLoadBalancerException',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema),
              ),
            },
          },
        },
        '494': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ListenerArn: Type.String(),
          Conditions: Type.Array(RuleConditionSchema),
          Priority: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50000,
              () => 'must be <= 50000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Actions: Type.Array(
            Type.Object(
              {
                Type: Type.Intersect([
                  ActionTypeEnumSchema,
                  Type.Any({ description: 'The type of action.' }),
                ]),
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
                    Type.Object(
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
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                            Type.Any({
                              description:
                                'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                            }),
                          ]),
                        ),
                      },
                      {
                        description:
                          'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
                      },
                    ),
                    Type.Any({
                      description:
                        '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
                    }),
                  ]),
                ),
                AuthenticateCognitoConfig: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        UserPoolArn: Type.Intersect([
                          AuthenticateCognitoActionUserPoolArnSchema,
                          Type.Any({
                            description:
                              'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                          }),
                        ]),
                        UserPoolClientId: Type.Intersect([
                          AuthenticateCognitoActionUserPoolClientIdSchema,
                          Type.Any({
                            description: 'The ID of the Amazon Cognito user pool client.',
                          }),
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
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                        description:
                          'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
                      },
                    ),
                    Type.Any({
                      description:
                        '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
                    }),
                  ]),
                ),
                Order: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                        (value) => Number(value) <= 50000,
                        () => 'must be <= 50000',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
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
                    Type.Object(
                      {
                        TargetGroups: Type.Optional(
                          Type.Intersect([
                            Type.Array(
                              Type.Object(
                                {
                                  TargetGroupArn: Type.Optional(
                                    Type.Intersect([
                                      TargetGroupArnSchema,
                                      Type.Any({
                                        description:
                                          'The Amazon Resource Name (ARN) of the target group.',
                                      }),
                                    ]),
                                  ),
                                  Weight: Type.Optional(
                                    Type.Intersect([
                                      Codec(
                                        Type.Refine(
                                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                          (value) => Number.isSafeInteger(Number(value)),
                                          () => 'must be a safe integer',
                                        ),
                                      )
                                        .Decode((value) => Number(value))
                                        .Encode((value) => String(value)),
                                      Type.Any({
                                        description: 'The weight. The range is 0 to 999.',
                                      }),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                                },
                              ),
                            ),
                            Type.Any({
                              description:
                                'The target groups. For Network Load Balancers, you can specify a single target group.',
                            }),
                          ]),
                        ),
                        TargetGroupStickinessConfig: Type.Optional(
                          Type.Intersect([
                            Type.Object(
                              {
                                Enabled: Type.Optional(
                                  Type.Intersect([
                                    Codec(
                                      Type.String({
                                        pattern:
                                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                      }),
                                    )
                                      .Decode((value) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                      )
                                      .Encode((value) => (value ? 'true' : 'false')),
                                    Type.Any({
                                      description:
                                        'Indicates whether target group stickiness is enabled.',
                                    }),
                                  ]),
                                ),
                                DurationSeconds: Type.Optional(
                                  Type.Intersect([
                                    Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    Type.Any({
                                      description:
                                        'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                                    }),
                                  ]),
                                ),
                              },
                              {
                                description:
                                  'Information about the target group stickiness for a rule.',
                              },
                            ),
                            Type.Any({ description: 'The target group stickiness for the rule.' }),
                          ]),
                        ),
                      },
                      { description: 'Information about a forward action.' },
                    ),
                    Type.Any({
                      description:
                        'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
              },
            ),
          ),
          Tags: Type.Optional(Type.Array(TagSchema, { minItems: 1 })),
          Action: Type.Literal('CreateRule'),
          Version: Type.Literal('2015-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(CreateRuleOutputSchema)) } },
        },
        '480': {
          description: 'PriorityInUseException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(PriorityInUseExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyTargetGroupsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyTargetGroupsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'TooManyRulesException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyRulesExceptionSchema)) },
          },
        },
        '483': {
          description: 'TargetGroupAssociationLimitException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TargetGroupAssociationLimitExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'IncompatibleProtocolsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(IncompatibleProtocolsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ListenerNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ListenerNotFoundExceptionSchema)) },
          },
        },
        '486': {
          description: 'TargetGroupNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TargetGroupNotFoundExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'TooManyRegistrationsForTargetIdException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyRegistrationsForTargetIdExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'TooManyTargetsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyTargetsExceptionSchema)) },
          },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnsupportedProtocolExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'TooManyActionsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyActionsExceptionSchema)) },
          },
        },
        '492': {
          description: 'InvalidLoadBalancerActionException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidLoadBalancerActionExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'TooManyUniqueTargetGroupsPerLoadBalancerException',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema),
              ),
            },
          },
        },
        '494': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('CreateRule'), Version: Type.Literal('2015-12-01') }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
