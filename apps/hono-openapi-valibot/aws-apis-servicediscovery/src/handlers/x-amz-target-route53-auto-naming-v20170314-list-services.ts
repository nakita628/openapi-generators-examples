import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  ListServicesResponseSchema,
  ListServicesRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314ListServicesHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.ListServices',
  describeRoute({
    operationId: 'ListServices',
    description:
      'Lists summary information for all the services that are associated with one or more specified namespaces.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListServicesResponseSchema) } },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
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
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.ListServices'),
    }),
  ),
  validator('json', ListServicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
