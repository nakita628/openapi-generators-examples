import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InternalServerErrorSchema,
  TrimmedDataAccessExceptionSchema,
  GetShardIteratorOutputSchema,
  GetShardIteratorInputSchema,
} from '../components'

export const xAmzTargetDynamoDbStreams20120810GetShardIteratorHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator',
  describeRoute({
    operationId: 'GetShardIterator',
    description:
      '<p>Returns a shard iterator. A shard iterator provides information about how to retrieve the stream records from within a shard. Use the shard iterator in a subsequent <code>GetRecords</code> request to read the stream records from the shard.</p> <note> <p>A shard iterator expires 15 minutes after it is returned to the requester.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetShardIteratorOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '482': {
        description: 'TrimmedDataAccessException',
        content: { 'application/json': { schema: resolver(TrimmedDataAccessExceptionSchema) } },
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
      'x-amz-target': v.literal('DynamoDBStreams_20120810.GetShardIterator'),
    }),
  ),
  validator('json', GetShardIteratorInputSchema),
  (c) => { throw new Error('Not implemented') },
)
