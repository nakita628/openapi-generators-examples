import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  ListOrganizationsResponseSchema,
  ListOrganizationsRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceListOrganizationsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListOrganizations',
  describeRoute({
    operationId: 'ListOrganizations',
    description: "Returns summaries of the customer's organizations.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListOrganizationsResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
      'x-amz-target': "'WorkMailService.ListOrganizations'",
    }),
  ),
  validator('json', ListOrganizationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
