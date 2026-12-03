import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        UserGroupId: z.string(),
        UserIdsToAdd: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserIdSchema).min(1),
          )
          .exactOptional(),
        UserIdsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserIdSchema).min(1),
          )
          .exactOptional(),
        Action: z.literal('ModifyUserGroup'),
        Version: z.literal('2015-02-02'),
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
      z.object({ Action: z.literal('ModifyUserGroup'), Version: z.literal('2015-02-02') }),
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
