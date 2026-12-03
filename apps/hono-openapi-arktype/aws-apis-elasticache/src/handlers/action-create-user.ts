import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  UserSchema,
  InputAuthenticationTypeSchema,
  UserAlreadyExistsFaultSchema,
  UserQuotaExceededFaultSchema,
  DuplicateUserNameFaultSchema,
} from '../components'

export const actionCreateUserHandler = new Hono()
  .get(
    '/#Action=CreateUser',
    describeRoute({
      operationId: 'GET_CreateUser',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UserSchema) } },
        },
        '480': {
          description: 'UserAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(UserAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'UserQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(UserQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'DuplicateUserNameFault',
          content: { 'text/xml': { schema: resolver(DuplicateUserNameFaultSchema) } },
        },
        '483': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
        '486': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        UserId: type('string')
          .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        UserName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        Engine: type('string').and(/[a-zA-Z]*/),
        'Passwords?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] >= 1')),
        ),
        AccessString: type('string').and(/.*\S.*/),
        'NoPasswordRequired?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'AuthenticationMode?': type({
          'Type?': type(InputAuthenticationTypeSchema).and(
            type('unknown').describe(
              'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
            ),
          ),
          'Passwords?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(StringSchema).array()).and(type('unknown[] >= 1')),
            ),
          ).and(
            type('unknown').describe(
              'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
            ),
          ),
        }).describe('Specifies the authentication mode to use.'),
        Action: "'CreateUser'",
        Version: "'2015-02-02'",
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
    '/#Action=CreateUser',
    describeRoute({
      operationId: 'POST_CreateUser',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UserSchema) } },
        },
        '480': {
          description: 'UserAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(UserAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'UserQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(UserQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'DuplicateUserNameFault',
          content: { 'text/xml': { schema: resolver(DuplicateUserNameFaultSchema) } },
        },
        '483': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
        '486': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateUser'", Version: "'2015-02-02'" })),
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
