import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InternalServerErrorSchema,
  GetRecordsOutputSchema,
  GetRecordsInputSchema,
  LimitExceededExceptionSchema,
  ExpiredIteratorExceptionSchema,
  TrimmedDataAccessExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDbStreams20120810GetRecordsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDBStreams_20120810.GetRecords',
  describeRoute({
    operationId: 'GetRecords',
    description:
      '<p>Retrieves the stream records from a given shard.</p> <p>Specify a shard iterator using the <code>ShardIterator</code> parameter. The shard iterator specifies the position in the shard from which you want to start reading stream records sequentially. If there are no stream records available in the portion of the shard that the iterator points to, <code>GetRecords</code> returns an empty list. Note that it might take multiple calls to get to a portion of the shard that contains stream records.</p> <note> <p> <code>GetRecords</code> can retrieve a maximum of 1 MB of data or 1000 stream records, whichever comes first.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetRecordsOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '483': {
        description: 'ExpiredIteratorException',
        content: { 'application/json': { schema: resolver(ExpiredIteratorExceptionSchema) } },
      },
      '484': {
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
      'x-amz-target': v.literal('DynamoDBStreams_20120810.GetRecords'),
    }),
  ),
  validator('json', GetRecordsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
