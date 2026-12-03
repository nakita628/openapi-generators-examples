import { Elysia } from 'elysia'
import {
  BooleanObjectSchema,
  ExpiredNextTokenExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ListStreamsInputSchema,
  ListStreamsInputLimitSchema,
  ListStreamsOutputSchema,
  NextTokenSchema,
  StreamARNSchema,
  StreamModeSchema,
  StreamModeDetailsSchema,
  StreamNameSchema,
  StreamNameListSchema,
  StreamStatusSchema,
  StreamSummarySchema,
  StreamSummaryListSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202ListstreamsModel } from './model'

export const xAmzTargetKinesis20131202Liststreams = new Elysia()
  .model({
    BooleanObject: BooleanObjectSchema,
    ExpiredNextTokenException: ExpiredNextTokenExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListStreamsInput: ListStreamsInputSchema,
    ListStreamsInputLimit: ListStreamsInputLimitSchema,
    ListStreamsOutput: ListStreamsOutputSchema,
    NextToken: NextTokenSchema,
    StreamARN: StreamARNSchema,
    StreamMode: StreamModeSchema,
    StreamModeDetails: StreamModeDetailsSchema,
    StreamName: StreamNameSchema,
    StreamNameList: StreamNameListSchema,
    StreamStatus: StreamStatusSchema,
    StreamSummary: StreamSummarySchema,
    StreamSummaryList: StreamSummaryListSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.ListStreams', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetKinesis20131202ListstreamsModel.ListStreamsQuery,
    headers: XAmzTargetKinesis20131202ListstreamsModel.ListStreamsHeaders,
    body: 'ListStreamsInput',
    response: {
      200: 'ListStreamsOutput',
      480: 'LimitExceededException',
      481: 'ExpiredNextTokenException',
      482: 'InvalidArgumentException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists your Kinesis data streams.</p> <p>The number of streams may be too large to return from a single call to <code>ListStreams</code>. You can limit the number of returned streams using the <code>Limit</code> parameter. If you do not specify a value for the <code>Limit</code> parameter, Kinesis Data Streams uses the default limit, which is currently 100.</p> <p>You can detect if there are more streams available to list by using the <code>HasMoreStreams</code> flag from the returned output. If there are more streams available, you can request more streams by using the name of the last stream returned by the <code>ListStreams</code> request in the <code>ExclusiveStartStreamName</code> parameter in a subsequent request to <code>ListStreams</code>. The group of stream names returned by the subsequent request is then added to the list. You can continue this process until all the stream names have been collected in the list. </p> <p> <a>ListStreams</a> has a limit of five transactions per second per account.</p>',
      operationId: 'ListStreams',
    },
  })
