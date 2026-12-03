import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  DescribeRefreshSchemasStatusResponseSchema,
  DescribeRefreshSchemasStatusMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeRefreshSchemasStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus',
  describeRoute({
    operationId: 'DescribeRefreshSchemasStatus',
    description: 'Returns the status of the RefreshSchemas operation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeRefreshSchemasStatusResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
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
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeRefreshSchemasStatus'),
    }),
  ),
  validator('json', DescribeRefreshSchemasStatusMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
