import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateAvailabilityConfigurationResponseSchema,
  UpdateAvailabilityConfigurationRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceUpdateAvailabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration',
  describeRoute({
    operationId: 'UpdateAvailabilityConfiguration',
    description:
      'Updates an existing <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateAvailabilityConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkMailService.UpdateAvailabilityConfiguration'),
    }),
  ),
  validator('json', UpdateAvailabilityConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
