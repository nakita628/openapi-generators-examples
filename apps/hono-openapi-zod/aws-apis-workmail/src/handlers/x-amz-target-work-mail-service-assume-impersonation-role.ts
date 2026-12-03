import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  AssumeImpersonationRoleResponseSchema,
  AssumeImpersonationRoleRequestSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceAssumeImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.AssumeImpersonationRole',
  describeRoute({
    operationId: 'AssumeImpersonationRole',
    description:
      'Assumes an impersonation role for the given WorkMail organization. This method returns an authentication token you can use to make impersonated calls.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssumeImpersonationRoleResponseSchema) },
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
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('WorkMailService.AssumeImpersonationRole'),
    }),
  ),
  validator('json', AssumeImpersonationRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
