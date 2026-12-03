import { Elysia } from 'elysia'
import {
  ClientLimitExceededExceptionSchema,
  ComparisonOperatorSchema,
  DataRetentionInHoursSchema,
  DeviceNameSchema,
  InvalidArgumentExceptionSchema,
  KmsKeyIdSchema,
  ListStreamsOutputSchema,
  MediaTypeSchema,
  NextTokenSchema,
  ResourceARNSchema,
  StatusSchema,
  StreamInfoSchema,
  StreamInfoListSchema,
  StreamNameSchema,
  TimestampSchema,
  VersionSchema,
} from '../../components/schemas'
import { ListstreamsModel } from './model'

export const liststreams = new Elysia()
  .model({
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    ComparisonOperator: ComparisonOperatorSchema,
    DataRetentionInHours: DataRetentionInHoursSchema,
    DeviceName: DeviceNameSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    KmsKeyId: KmsKeyIdSchema,
    ListStreamsOutput: ListStreamsOutputSchema,
    MediaType: MediaTypeSchema,
    NextToken: NextTokenSchema,
    ResourceARN: ResourceARNSchema,
    Status: StatusSchema,
    StreamInfo: StreamInfoSchema,
    StreamInfoList: StreamInfoListSchema,
    StreamName: StreamNameSchema,
    Timestamp: TimestampSchema,
    Version: VersionSchema,
  })
  .post('/listStreams', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListstreamsModel.ListStreamsQuery,
    headers: ListstreamsModel.ListStreamsHeaders,
    body: ListstreamsModel.ListStreamsBody,
    response: {
      200: 'ListStreamsOutput',
      480: 'ClientLimitExceededException',
      481: 'InvalidArgumentException',
    },
    detail: {
      tags: [],
      description:
        'Returns an array of <code>StreamInfo</code> objects. Each object describes a stream. To retrieve only streams that satisfy a specific condition, you can specify a <code>StreamNameCondition</code>. ',
      operationId: 'ListStreams',
    },
  })
