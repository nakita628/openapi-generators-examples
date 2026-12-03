import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteConfigurationAggregator'",
    }),
  ),
  validator('json', DeleteConfigurationAggregatorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
