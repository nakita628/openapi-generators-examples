import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UserNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  UserSchema,
  InvalidUserStateFaultSchema,
  DefaultUserAssociatedToUserGroupFaultSchema,
} from '../components'

export const actionDeleteUserHandler = new Hono()
  .get(
    '/#Action=DeleteUser',
    describeRoute({
      operationId: 'GET_DeleteUser',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UserSchema) } },
        },
        '480': {
          description: 'InvalidUserStateFault',
          content: { 'text/xml': { schema: resolver(InvalidUserStateFaultSchema) } },
        },
        '481': {
          description: 'UserNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserNotFoundFaultSchema) } },
        },
        '482': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '484': {
          description: 'DefaultUserAssociatedToUserGroupFault',
          content: {
            'text/xml': { schema: resolver(DefaultUserAssociatedToUserGroupFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        UserId: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .min(1),
        Action: z.literal('DeleteUser'),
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
    '/#Action=DeleteUser',
    describeRoute({
      operationId: 'POST_DeleteUser',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UserSchema) } },
        },
        '480': {
          description: 'InvalidUserStateFault',
          content: { 'text/xml': { schema: resolver(InvalidUserStateFaultSchema) } },
        },
        '481': {
          description: 'UserNotFoundFault',
          content: { 'text/xml': { schema: resolver(UserNotFoundFaultSchema) } },
        },
        '482': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '484': {
          description: 'DefaultUserAssociatedToUserGroupFault',
          content: {
            'text/xml': { schema: resolver(DefaultUserAssociatedToUserGroupFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteUser'), Version: z.literal('2015-02-02') }),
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
