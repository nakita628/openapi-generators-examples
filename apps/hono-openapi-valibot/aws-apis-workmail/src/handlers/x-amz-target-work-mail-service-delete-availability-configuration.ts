import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DeleteAvailabilityConfigurationResponseSchema,
  DeleteAvailabilityConfigurationRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceDeleteAvailabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration',
  describeRoute({
    operationId: 'DeleteAvailabilityConfiguration',
    description:
      'Deletes the <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteAvailabilityConfigurationResponseSchema) },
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
      'x-amz-target': v.literal('WorkMailService.DeleteAvailabilityConfiguration'),
    }),
  ),
  validator('json', DeleteAvailabilityConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
