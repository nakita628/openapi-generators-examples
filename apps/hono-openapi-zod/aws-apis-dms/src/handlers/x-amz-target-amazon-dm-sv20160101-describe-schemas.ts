import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  DescribeSchemasResponseSchema,
  DescribeSchemasMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeSchemasHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas',
  describeRoute({
    operationId: 'DescribeSchemas',
    description: '<p>Returns information about the schema for the specified endpoint.</p> <p/>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeSchemasResponseSchema) } },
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
    'query',
    z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeSchemas'),
    }),
  ),
  validator('json', DescribeSchemasMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
