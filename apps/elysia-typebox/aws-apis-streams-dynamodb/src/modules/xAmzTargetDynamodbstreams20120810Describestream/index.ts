import { Elysia } from 'elysia'
import {
  DateSchema,
  DescribeStreamInputSchema,
  DescribeStreamOutputSchema,
  InternalServerErrorSchema,
  KeySchemaSchema,
  KeySchemaAttributeNameSchema,
  KeySchemaElementSchema,
  KeyTypeSchema,
  PositiveIntegerObjectSchema,
  ResourceNotFoundExceptionSchema,
  SequenceNumberSchema,
  SequenceNumberRangeSchema,
  ShardSchema,
  ShardDescriptionListSchema,
  ShardIdSchema,
  StreamArnSchema,
  StreamDescriptionSchema,
  StreamStatusSchema,
  StreamViewTypeSchema,
  StringSchema,
  TableNameSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodbstreams20120810DescribestreamModel } from './model'

export const xAmzTargetDynamodbstreams20120810Describestream = new Elysia()
  .model({
    Date: DateSchema,
    DescribeStreamInput: DescribeStreamInputSchema,
    DescribeStreamOutput: DescribeStreamOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    KeySchema: KeySchemaSchema,
    KeySchemaAttributeName: KeySchemaAttributeNameSchema,
    KeySchemaElement: KeySchemaElementSchema,
    KeyType: KeyTypeSchema,
    PositiveIntegerObject: PositiveIntegerObjectSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SequenceNumber: SequenceNumberSchema,
    SequenceNumberRange: SequenceNumberRangeSchema,
    Shard: ShardSchema,
    ShardDescriptionList: ShardDescriptionListSchema,
    ShardId: ShardIdSchema,
    StreamArn: StreamArnSchema,
    StreamDescription: StreamDescriptionSchema,
    StreamStatus: StreamStatusSchema,
    StreamViewType: StreamViewTypeSchema,
    String: StringSchema,
    TableName: TableNameSchema,
  })
  .post('/#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodbstreams20120810DescribestreamModel.DescribeStreamHeaders,
    body: 'DescribeStreamInput',
    response: {
      200: 'DescribeStreamOutput',
      480: 'ResourceNotFoundException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a stream, including the current status of the stream, its Amazon Resource Name (ARN), the composition of its shards, and its corresponding DynamoDB table.</p> <note> <p>You can call <code>DescribeStream</code> at a maximum rate of 10 times per second.</p> </note> <p>Each shard in the stream has a <code>SequenceNumberRange</code> associated with it. If the <code>SequenceNumberRange</code> has a <code>StartingSequenceNumber</code> but no <code>EndingSequenceNumber</code>, then the shard is still open (able to receive more stream records). If both <code>StartingSequenceNumber</code> and <code>EndingSequenceNumber</code> are present, then that shard is closed and can no longer receive more data.</p>',
      operationId: 'DescribeStream',
    },
  })
