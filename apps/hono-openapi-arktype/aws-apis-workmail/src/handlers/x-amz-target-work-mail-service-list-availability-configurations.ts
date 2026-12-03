import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'WorkMailService.ListAvailabilityConfigurations'",
    }),
  ),
  validator('json', ListAvailabilityConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
