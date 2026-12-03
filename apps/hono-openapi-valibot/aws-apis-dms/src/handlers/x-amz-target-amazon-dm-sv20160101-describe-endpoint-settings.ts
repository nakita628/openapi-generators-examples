import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() }))),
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
      'x-amz-target': v.literal('AmazonDMSv20160101.DescribeEndpointSettings'),
    }),
  ),
  validator('json', DescribeEndpointSettingsMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
