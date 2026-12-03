import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UserNotFoundFaultSchema,
  UserGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidUserGroupStateFaultSchema,
  DuplicateUserNameFaultSchema,
  UserGroupSchema,
  UserIdSchema,
  DefaultUserRequiredSchema,
} from '../components'

export const actionModifyUserGroupHandler = new Hono()
  .get(
    '/#Action=ModifyUserGroup',
    describeRoute({
      operationId: 'GET_ModifyUserGroup',
      description: 'Changes the list of users that belong to the user group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UserGroupSchema) } },
        },
        '480': {
          description: 'UserGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'UserNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserNotFoundFaultSchema) } },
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
          description: 'DefaultUserRequired',
          content: { 'text/xml': { schema: resolver(DefaultUserRequiredSchema) } },
        },
        '485': {
          description: 'InvalidUserGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidUserGroupStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '487': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        UserGroupId: v.string(),
        UserIdsToAdd: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(UserIdSchema),
            v.minLength(1),
          ),
        ),
        UserIdsToRemove: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(UserIdSchema),
            v.minLength(1),
          ),
        ),
        Action: v.literal('ModifyUserGroup'),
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
    '/#Action=ModifyUserGroup',
    describeRoute({
      operationId: 'POST_ModifyUserGroup',
      description: 'Changes the list of users that belong to the user group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UserGroupSchema) } },
        },
        '480': {
          description: 'UserGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'UserNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserNotFoundFaultSchema) } },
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
          description: 'DefaultUserRequired',
          content: { 'text/xml': { schema: resolver(DefaultUserRequiredSchema) } },
        },
        '485': {
          description: 'InvalidUserGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidUserGroupStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '487': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyUserGroup'), Version: v.literal('2015-02-02') }),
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
