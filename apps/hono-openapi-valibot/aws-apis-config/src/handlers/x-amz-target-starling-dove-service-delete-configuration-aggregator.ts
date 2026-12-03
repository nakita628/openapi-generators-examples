import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StarlingDoveService.DeleteConfigurationAggregator'),
    }),
  ),
  validator('json', DeleteConfigurationAggregatorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
