import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  ListOperationsResponseSchema,
  ListOperationsRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515ListOperationsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ListOperations',
  describeRoute({
    operationId: 'ListOperations',
    description:
      '<p>Returns information about all of the operations that return an operation ID and that have ever been performed on domains that were registered by the current account. </p> <p>This command runs only in the us-east-1 Region.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListOperationsResponseSchema) } },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxItems: v.string(), Marker: v.string() }))),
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
      'x-amz-target': v.literal('Route53Domains_v20140515.ListOperations'),
    }),
  ),
  validator('json', ListOperationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
