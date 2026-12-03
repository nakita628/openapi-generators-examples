import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ListAvailabilityConfigurationsResponseSchema,
  ListAvailabilityConfigurationsRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceListAvailabilityConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations',
  describeRoute({
    operationId: 'ListAvailabilityConfigurations',
    description:
      "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListAvailabilityConfigurationsResponseSchema) },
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
      'x-amz-target': z.literal('WorkMailService.ListAvailabilityConfigurations'),
    }),
  ),
  validator('json', ListAvailabilityConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
