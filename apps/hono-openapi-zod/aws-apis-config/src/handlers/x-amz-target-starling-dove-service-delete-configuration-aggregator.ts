import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NoSuchConfigurationAggregatorExceptionSchema,
  DeleteConfigurationAggregatorRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator',
  describeRoute({
    operationId: 'DeleteConfigurationAggregator',
    description:
      'Deletes the specified configuration aggregator and the aggregated data associated with the aggregator.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'NoSuchConfigurationAggregatorException',
        content: {
          'application/json': { schema: resolver(NoSuchConfigurationAggregatorExceptionSchema) },
        },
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
      'x-amz-target': z.literal('StarlingDoveService.DeleteConfigurationAggregator'),
    }),
  ),
  validator('json', DeleteConfigurationAggregatorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
