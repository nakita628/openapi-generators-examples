import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ListImpersonationRolesResponseSchema,
  ListImpersonationRolesRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceListImpersonationRolesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListImpersonationRoles',
  describeRoute({
    operationId: 'ListImpersonationRoles',
    description: 'Lists all the impersonation roles for the given WorkMail organization.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListImpersonationRolesResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('WorkMailService.ListImpersonationRoles'),
    }),
  ),
  validator('json', ListImpersonationRolesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
