import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DeleteImpersonationRoleResponseSchema,
  DeleteImpersonationRoleRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceDeleteImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteImpersonationRole',
  describeRoute({
    operationId: 'DeleteImpersonationRole',
    description: 'Deletes an impersonation role for the given WorkMail organization.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteImpersonationRoleResponseSchema) },
        },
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
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteImpersonationRole'",
    }),
  ),
  validator('json', DeleteImpersonationRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
