import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('WorkMailService.ListOrganizations'),
    }),
  ),
  validator('json', ListOrganizationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
