import { Elysia, t } from 'elysia'
import {
  ConsumerARNSchema,
  ConsumerNameSchema,
  DeregisterStreamConsumerInputSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StreamARNSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202DeregisterstreamconsumerModel } from './model'

export const xAmzTargetKinesis20131202Deregisterstreamconsumer = new Elysia()
  .model({
    ConsumerARN: ConsumerARNSchema,
    ConsumerName: ConsumerNameSchema,
    DeregisterStreamConsumerInput: DeregisterStreamConsumerInputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamARN: StreamARNSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesis20131202DeregisterstreamconsumerModel.DeregisterStreamConsumerHeaders,
    body: 'DeregisterStreamConsumerInput',
    response: {
      200: t.Void(),
      480: 'LimitExceededException',
      481: 'ResourceNotFoundException',
      482: 'InvalidArgumentException',
    },
    detail: {
      tags: [],
      description:
        "<p>To deregister a consumer, provide its ARN. Alternatively, you can provide the ARN of the data stream and the name you gave the consumer when you registered it. You may also provide all three parameters, as long as they don't conflict with each other. If you don't know the name or ARN of the consumer that you want to deregister, you can use the <a>ListStreamConsumers</a> operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. The description of a consumer contains its name and ARN.</p> <p>This operation has a limit of five transactions per second per stream.</p>",
      operationId: 'DeregisterStreamConsumer',
    },
  })
