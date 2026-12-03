import { Elysia } from 'elysia'
import {
  GetShardIteratorInputSchema,
  GetShardIteratorOutputSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  SequenceNumberSchema,
  ShardIdSchema,
  ShardIteratorSchema,
  ShardIteratorTypeSchema,
  StreamArnSchema,
  TrimmedDataAccessExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodbstreams20120810GetsharditeratorModel } from './model'

export const xAmzTargetDynamodbstreams20120810Getsharditerator = new Elysia()
  .model({
    GetShardIteratorInput: GetShardIteratorInputSchema,
    GetShardIteratorOutput: GetShardIteratorOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SequenceNumber: SequenceNumberSchema,
    ShardId: ShardIdSchema,
    ShardIterator: ShardIteratorSchema,
    ShardIteratorType: ShardIteratorTypeSchema,
    StreamArn: StreamArnSchema,
    TrimmedDataAccessException: TrimmedDataAccessExceptionSchema,
  })
  .post('/#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodbstreams20120810GetsharditeratorModel.GetShardIteratorHeaders,
    body: 'GetShardIteratorInput',
    response: {
      200: 'GetShardIteratorOutput',
      480: 'ResourceNotFoundException',
      481: 'InternalServerError',
      482: 'TrimmedDataAccessException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a shard iterator. A shard iterator provides information about how to retrieve the stream records from within a shard. Use the shard iterator in a subsequent <code>GetRecords</code> request to read the stream records from the shard.</p> <note> <p>A shard iterator expires 15 minutes after it is returned to the requester.</p> </note>',
      operationId: 'GetShardIterator',
    },
  })
