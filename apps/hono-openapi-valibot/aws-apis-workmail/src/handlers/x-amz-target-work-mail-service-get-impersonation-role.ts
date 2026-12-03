import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetImpersonationRoleResponseSchema,
  GetImpersonationRoleRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceGetImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetImpersonationRole',
  describeRoute({
    operationId: 'GetImpersonationRole',
    description: 'Gets the impersonation role details for the given WorkMail organization.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetImpersonationRoleResponseSchema) } },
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
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('WorkMailService.GetImpersonationRole'),
    }),
  ),
  validator('json', GetImpersonationRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
