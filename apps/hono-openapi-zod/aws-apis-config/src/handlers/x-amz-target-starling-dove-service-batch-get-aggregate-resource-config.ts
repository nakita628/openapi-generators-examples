import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BatchGetAggregateResourceConfigResponseSchema,
  BatchGetAggregateResourceConfigRequestSchema,
  ValidationExceptionSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig',
  describeRoute({
    operationId: 'BatchGetAggregateResourceConfig',
    description:
      '<p>Returns the current configuration items for resources that are present in your Config aggregator. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty <code>unprocessedResourceIdentifiers</code> list. </p> <note> <ul> <li> <p>The API does not return results for deleted resources.</p> </li> <li> <p> The API does not return tags and relationships.</p> </li> </ul> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(BatchGetAggregateResourceConfigResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': z.literal('StarlingDoveService.BatchGetAggregateResourceConfig'),
    }),
  ),
  validator('json', BatchGetAggregateResourceConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
