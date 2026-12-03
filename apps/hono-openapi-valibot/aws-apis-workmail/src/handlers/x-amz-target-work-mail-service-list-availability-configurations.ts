import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('WorkMailService.ListAvailabilityConfigurations'),
    }),
  ),
  validator('json', ListAvailabilityConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
