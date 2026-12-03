import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { ConsumersModel } from './model'

export const consumers = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/consumers/:groupid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.createConsumerParams,
    response: { 200: t.Void(), 409: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Consumers'],
      description:
        'Creates a consumer instance in the given consumer group. You can optionally specify a consumer name and supported configuration options. It returns a base URI which must be used to construct URLs for subsequent requests against this consumer instance.',
      operationId: 'createConsumer',
    },
  })
  .post('/consumers/:groupid/instances/:name/positions/beginning', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.seekToBeginningParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Seek', 'Consumers'],
      description:
        'Configures a subscribed consumer to seek (and subsequently read from) the first offset in one or more given topic partitions.',
      operationId: 'seekToBeginning',
    },
  })
  .post('/consumers/:groupid/instances/:name/positions/end', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.seekToEndParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Seek', 'Consumers'],
      description:
        'Configures a subscribed consumer to seek (and subsequently read from) the offset at the end of one or more of the given topic partitions.',
      operationId: 'seekToEnd',
    },
  })
  .get('/consumers/:groupid/instances/:name/subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.listSubscriptionsParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Consumers'],
      description: 'Retrieves a list of the topics to which the consumer is subscribed.',
      operationId: 'listSubscriptions',
    },
  })
  .post('/consumers/:groupid/instances/:name/subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.subscribeParams,
    response: { 204: t.Void(), 404: t.Void(), 409: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Consumers'],
      description:
        'Subscribes a consumer to one or more topics. You can describe the topics to which the consumer will subscribe in a list (of `Topics` type) or as a `topic_pattern` field. Each call replaces the subscriptions for the subscriber.',
      operationId: 'subscribe',
    },
  })
  .delete('/consumers/:groupid/instances/:name/subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.unsubscribeParams,
    response: { 204: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Consumers'],
      description: 'Unsubscribes a consumer from all topics.',
      operationId: 'unsubscribe',
    },
  })
  .post('/consumers/:groupid/instances/:name/positions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.seekParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Seek', 'Consumers'],
      description:
        'Configures a subscribed consumer to fetch offsets from a particular offset the next time it fetches a set of records from a given topic partition. This overrides the default fetch behavior for consumers. You can specify one or more topic partitions.',
      operationId: 'seek',
    },
  })
  .post('/consumers/:groupid/instances/:name/assignments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.assignParams,
    response: { 204: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Consumers'],
      description: 'Assigns one or more topic partitions to a consumer.',
      operationId: 'assign',
    },
  })
  .get('/consumers/:groupid/instances/:name/records', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.pollParams,
    query: ConsumersModel.pollQuery,
    response: { 200: t.Void(), 404: t.Void(), 406: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Consumers'],
      description:
        'Retrieves records for a subscribed consumer, including message values, topics, and partitions. The request for this operation MUST use the base URL (including the host and port) returned in the response from the `POST` request to `/consumers/{groupid}` that was used to create this consumer.',
      operationId: 'poll',
    },
  })
  .delete('/consumers/:groupid/instances/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.deleteConsumerParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Consumers'],
      description:
        'Deletes a specified consumer instance. The request for this operation MUST use the base URL (including the host and port) returned in the response from the `POST` request to `/consumers/{groupid}` that was used to create this consumer.',
      operationId: 'deleteConsumer',
    },
  })
  .post('/consumers/:groupid/instances/:name/offsets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.commitParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Consumers'],
      description:
        'Commits a list of consumer offsets. To commit offsets for all records fetched by the consumer, leave the request body empty.',
      operationId: 'commit',
    },
  })
