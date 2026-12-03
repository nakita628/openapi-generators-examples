import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  ListStreamsInputSchema,
  ListStreamsOutputSchema,
  PositiveIntegerObjectSchema,
  ResourceNotFoundExceptionSchema,
  StreamSchema,
  StreamArnSchema,
  StreamListSchema,
  StringSchema,
  TableNameSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodbstreams20120810ListstreamsModel } from './model'

export const xAmzTargetDynamodbstreams20120810Liststreams = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    ListStreamsInput: ListStreamsInputSchema,
    ListStreamsOutput: ListStreamsOutputSchema,
    PositiveIntegerObject: PositiveIntegerObjectSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Stream: StreamSchema,
    StreamArn: StreamArnSchema,
    StreamList: StreamListSchema,
    String: StringSchema,
    TableName: TableNameSchema,
  })
  .post('/#X-Amz-Target=DynamoDBStreams_20120810.ListStreams', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodbstreams20120810ListstreamsModel.ListStreamsHeaders,
    body: 'ListStreamsInput',
    response: {
      200: 'ListStreamsOutput',
      480: 'ResourceNotFoundException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns an array of stream ARNs associated with the current account and endpoint. If the <code>TableName</code> parameter is present, then <code>ListStreams</code> will return only the streams ARNs for that table.</p> <note> <p>You can call <code>ListStreams</code> at a maximum rate of 5 times per second.</p> </note>',
      operationId: 'ListStreams',
    },
  })
