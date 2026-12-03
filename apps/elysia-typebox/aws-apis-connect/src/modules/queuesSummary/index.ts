import { Elysia } from 'elysia'
import {
  ARNSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListQueuesResponseSchema,
  NextTokenSchema,
  QueueIdSchema,
  QueueNameSchema,
  QueueSummarySchema,
  QueueSummaryListSchema,
  QueueTypeSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { QueuesSummaryModel } from './model'

export const queuesSummary = new Elysia()
  .model({
    ARN: ARNSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListQueuesResponse: ListQueuesResponseSchema,
    NextToken: NextTokenSchema,
    QueueId: QueueIdSchema,
    QueueName: QueueNameSchema,
    QueueSummary: QueueSummarySchema,
    QueueSummaryList: QueueSummaryListSchema,
    QueueType: QueueTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/queues-summary/:InstanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: QueuesSummaryModel.ListQueuesParams,
    query: QueuesSummaryModel.ListQueuesQuery,
    headers: QueuesSummaryModel.ListQueuesHeaders,
    response: {
      200: 'ListQueuesResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides information about the queues for the specified Amazon Connect instance.</p> <p>If you do not specify a <code>QueueTypes</code> parameter, both standard and agent queues are returned. This might cause an unexpected truncation of results if you have more than 1000 agents and you limit the number of results of the API call in code.</p> <p>For more information about queues, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-queues-standard-and-agent.html">Queues: Standard and Agent</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'ListQueues',
    },
  })
