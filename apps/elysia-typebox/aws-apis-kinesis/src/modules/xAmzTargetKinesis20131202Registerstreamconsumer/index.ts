import { Elysia } from 'elysia'
import {
  ConsumerSchema,
  ConsumerARNSchema,
  ConsumerNameSchema,
  ConsumerStatusSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  RegisterStreamConsumerInputSchema,
  RegisterStreamConsumerOutputSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StreamARNSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202RegisterstreamconsumerModel } from './model'

export const xAmzTargetKinesis20131202Registerstreamconsumer = new Elysia()
  .model({
    Consumer: ConsumerSchema,
    ConsumerARN: ConsumerARNSchema,
    ConsumerName: ConsumerNameSchema,
    ConsumerStatus: ConsumerStatusSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    RegisterStreamConsumerInput: RegisterStreamConsumerInputSchema,
    RegisterStreamConsumerOutput: RegisterStreamConsumerOutputSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamARN: StreamARNSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesis20131202RegisterstreamconsumerModel.RegisterStreamConsumerHeaders,
    body: 'RegisterStreamConsumerInput',
    response: {
      200: 'RegisterStreamConsumerOutput',
      480: 'InvalidArgumentException',
      481: 'LimitExceededException',
      482: 'ResourceInUseException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Registers a consumer with a Kinesis data stream. When you use this operation, the consumer you register can then call <a>SubscribeToShard</a> to receive data from the stream using enhanced fan-out, at a rate of up to 2 MiB per second for every shard you subscribe to. This rate is unaffected by the total number of consumers that read from the same stream.</p> <p>You can register up to 20 consumers per stream. A given consumer can only be registered with one stream at a time.</p> <p>For an example of how to use this operations, see <a href="/streams/latest/dev/building-enhanced-consumers-api.html">Enhanced Fan-Out Using the Kinesis Data Streams API</a>.</p> <p>The use of this operation has a limit of five transactions per second per account. Also, only 5 consumers can be created simultaneously. In other words, you cannot have more than 5 consumers in a <code>CREATING</code> status at the same time. Registering a 6th consumer while there are 5 in a <code>CREATING</code> status results in a <code>LimitExceededException</code>.</p>',
      operationId: 'RegisterStreamConsumer',
    },
  })
