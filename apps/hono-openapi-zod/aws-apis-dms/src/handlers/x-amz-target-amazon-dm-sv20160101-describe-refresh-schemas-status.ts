import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeRefreshSchemasStatus'),
    }),
  ),
  validator('json', DescribeRefreshSchemasStatusMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
