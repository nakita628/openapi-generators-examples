import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('AmazonDMSv20160101.DescribeEndpointSettings'),
    }),
  ),
  validator('json', DescribeEndpointSettingsMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
