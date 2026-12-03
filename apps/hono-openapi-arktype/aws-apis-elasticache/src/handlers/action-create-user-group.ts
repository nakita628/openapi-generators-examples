import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagSchema,
  UserNotFoundFaultSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  DuplicateUserNameFaultSchema,
  UserGroupSchema,
  UserIdSchema,
  UserGroupAlreadyExistsFaultSchema,
  DefaultUserRequiredSchema,
  UserGroupQuotaExceededFaultSchema,
} from '../components'

export const actionCreateUserGroupHandler = new Hono()
  .get(
    '/#Action=CreateUserGroup',
    describeRoute({
      operationId: 'GET_CreateUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UserGroupSchema) } },
        },
        '480': {
          description: 'UserNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DuplicateUserNameFault',
          content: { 'text/xml': { schema: resolver(DuplicateUserNameFaultSchema) } },
        },
        '482': {
          description: 'UserGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(UserGroupAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DefaultUserRequired',
          content: { 'text/xml': { schema: resolver(DefaultUserRequiredSchema) } },
        },
        '485': {
          description: 'UserGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(UserGroupQuotaExceededFaultSchema) } },
        },
        '486': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '487': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        UserGroupId: 'string',
        Engine: type('string').and(/[a-zA-Z]*/),
        'UserIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: "'CreateUserGroup'",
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
    '/#Action=CreateUserGroup',
    describeRoute({
      operationId: 'POST_CreateUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UserGroupSchema) } },
        },
        '480': {
          description: 'UserNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DuplicateUserNameFault',
          content: { 'text/xml': { schema: resolver(DuplicateUserNameFaultSchema) } },
        },
        '482': {
          description: 'UserGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(UserGroupAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DefaultUserRequired',
          content: { 'text/xml': { schema: resolver(DefaultUserRequiredSchema) } },
        },
        '485': {
          description: 'UserGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(UserGroupQuotaExceededFaultSchema) } },
        },
        '486': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '487': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateUserGroup'", Version: "'2015-02-02'" })),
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
