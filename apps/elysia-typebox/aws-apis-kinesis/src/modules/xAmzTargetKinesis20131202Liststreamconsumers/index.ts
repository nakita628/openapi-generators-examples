import { Elysia } from 'elysia'
import {
  ConsumerSchema,
  ConsumerARNSchema,
  ConsumerListSchema,
  ConsumerNameSchema,
  ConsumerStatusSchema,
  ExpiredNextTokenExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ListStreamConsumersInputSchema,
  ListStreamConsumersInputLimitSchema,
  ListStreamConsumersOutputSchema,
  NextTokenSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StreamARNSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202ListstreamconsumersModel } from './model'

export const xAmzTargetKinesis20131202Liststreamconsumers = new Elysia()
  .model({
    Consumer: ConsumerSchema,
    ConsumerARN: ConsumerARNSchema,
    ConsumerList: ConsumerListSchema,
    ConsumerName: ConsumerNameSchema,
    ConsumerStatus: ConsumerStatusSchema,
    ExpiredNextTokenException: ExpiredNextTokenExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListStreamConsumersInput: ListStreamConsumersInputSchema,
    ListStreamConsumersInputLimit: ListStreamConsumersInputLimitSchema,
    ListStreamConsumersOutput: ListStreamConsumersOutputSchema,
    NextToken: NextTokenSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StreamARN: StreamARNSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.ListStreamConsumers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetKinesis20131202ListstreamconsumersModel.ListStreamConsumersQuery,
    headers: XAmzTargetKinesis20131202ListstreamconsumersModel.ListStreamConsumersHeaders,
    body: 'ListStreamConsumersInput',
    response: {
      200: 'ListStreamConsumersOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidArgumentException',
      482: 'LimitExceededException',
      483: 'ExpiredNextTokenException',
      484: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the consumers registered to receive data from a stream using enhanced fan-out, and provides information about each consumer.</p> <p>This operation has a limit of 5 transactions per second per stream.</p>',
      operationId: 'ListStreamConsumers',
    },
  })
