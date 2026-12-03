import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoSuchConfigurationAggregatorExceptionSchema),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('StarlingDoveService.DeleteConfigurationAggregator'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteConfigurationAggregatorRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
