import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        UserGroupId: v.string(),
        Engine: v.pipe(v.string(), v.regex(/[a-zA-Z]*/)),
        UserIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(UserIdSchema),
            v.minLength(1),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateUserGroup'),
        Version: v.literal('2015-02-02'),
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
    validator(
      'query',
      v.object({ Action: v.literal('CreateUserGroup'), Version: v.literal('2015-02-02') }),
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
