import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDMSv20160101.DescribeRefreshSchemasStatus'",
    }),
  ),
  validator('json', DescribeRefreshSchemasStatusMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
