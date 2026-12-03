import { Elysia } from 'elysia'
import {
  ConsumerARNSchema,
  ConsumerDescriptionSchema,
  ConsumerNameSchema,
  ConsumerStatusSchema,
  DescribeStreamConsumerInputSchema,
  DescribeStreamConsumerOutputSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StreamARNSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202DescribestreamconsumerModel } from './model'

export const xAmzTargetKinesis20131202Describestreamconsumer = new Elysia()
  .model({
    ConsumerARN: ConsumerARNSchema,
    ConsumerDescription: ConsumerDescriptionSchema,
    ConsumerName: ConsumerNameSchema,
    ConsumerStatus: ConsumerStatusSchema,
    DescribeStreamConsumerInput: DescribeStreamConsumerInputSchema,
    DescribeStreamConsumerOutput: DescribeStreamConsumerOutputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamARN: StreamARNSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesis20131202DescribestreamconsumerModel.DescribeStreamConsumerHeaders,
    body: 'DescribeStreamConsumerInput',
    response: {
      200: 'DescribeStreamConsumerOutput',
      480: 'LimitExceededException',
      481: 'ResourceNotFoundException',
      482: 'InvalidArgumentException',
    },
    detail: {
      tags: [],
      description:
        "<p>To get the description of a registered consumer, provide the ARN of the consumer. Alternatively, you can provide the ARN of the data stream and the name you gave the consumer when you registered it. You may also provide all three parameters, as long as they don't conflict with each other. If you don't know the name or ARN of the consumer that you want to describe, you can use the <a>ListStreamConsumers</a> operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream.</p> <p>This operation has a limit of 20 transactions per second per stream.</p>",
      operationId: 'DescribeStreamConsumer',
    },
  })
