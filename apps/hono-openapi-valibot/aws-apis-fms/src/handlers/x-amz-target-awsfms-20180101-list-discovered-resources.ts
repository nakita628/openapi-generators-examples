import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidOperationExceptionSchema,
  InvalidInputExceptionSchema,
  InternalErrorExceptionSchema,
  ListDiscoveredResourcesResponseSchema,
  ListDiscoveredResourcesRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101ListDiscoveredResourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources',
  describeRoute({
    operationId: 'ListDiscoveredResources',
    description:
      "Returns an array of resources in the organization's accounts that are available to be associated with a resource set.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListDiscoveredResourcesResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSFMS_20180101.ListDiscoveredResources'),
    }),
  ),
  validator('json', ListDiscoveredResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
