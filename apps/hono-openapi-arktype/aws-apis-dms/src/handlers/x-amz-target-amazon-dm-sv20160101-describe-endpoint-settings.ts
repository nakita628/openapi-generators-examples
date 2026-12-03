import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DescribeEndpointSettingsResponseSchema,
  DescribeEndpointSettingsMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeEndpointSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings',
  describeRoute({
    operationId: 'DescribeEndpointSettings',
    description:
      'Returns information about the possible endpoint settings available when you create an endpoint for a specific database engine.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeEndpointSettingsResponseSchema) },
        },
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
      'x-amz-target': "'AmazonDMSv20160101.DescribeEndpointSettings'",
    }),
  ),
  validator('json', DescribeEndpointSettingsMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
