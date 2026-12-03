import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DescribeEndpointTypesResponseSchema,
  DescribeEndpointTypesMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeEndpointTypesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes',
  describeRoute({
    operationId: 'DescribeEndpointTypes',
    description: 'Returns information about the type of endpoints available.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeEndpointTypesResponseSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxRecords?': 'string', 'Marker?': 'string' })),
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
      'x-amz-target': "'AmazonDMSv20160101.DescribeEndpointTypes'",
    }),
  ),
  validator('json', DescribeEndpointTypesMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
