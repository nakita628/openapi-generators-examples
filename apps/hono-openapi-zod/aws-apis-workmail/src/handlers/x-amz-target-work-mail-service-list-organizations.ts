import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('WorkMailService.ListOrganizations'),
    }),
  ),
  validator('json', ListOrganizationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
