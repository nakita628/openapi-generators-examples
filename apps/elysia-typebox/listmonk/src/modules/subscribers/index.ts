import { Elysia } from 'elysia'
import {
  BounceSchema,
  NewSubscriberSchema,
  SubscriberSchema,
  SubscriberDataSchema,
  SubscriberProfileSchema,
  SubscriberQueryRequestSchema,
  SubscriptionsSchema,
  UpdateSubscriberSchema,
} from '../../components/schemas'
import { SubscribersModel } from './model'

export const subscribers = new Elysia()
  .model({
    Bounce: BounceSchema,
    NewSubscriber: NewSubscriberSchema,
    Subscriber: SubscriberSchema,
    SubscriberData: SubscriberDataSchema,
    SubscriberProfile: SubscriberProfileSchema,
    SubscriberQueryRequest: SubscriberQueryRequestSchema,
    Subscriptions: SubscriptionsSchema,
    UpdateSubscriber: UpdateSubscriberSchema,
  })
  .get('/subscribers', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubscribersModel.getSubscribersQuery,
    response: { 200: SubscribersModel.getSubscribersResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'returns all subscribers.',
      operationId: 'getSubscribers',
    },
  })
  .post('/subscribers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewSubscriber',
    response: { 200: SubscribersModel.createSubscriberResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'handles creation of new subscriber',
      operationId: 'createSubscriber',
    },
  })
  .delete('/subscribers', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubscribersModel.deleteSubscriberByListQuery,
    response: { 200: SubscribersModel.deleteSubscriberByListResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'handles subscribers deletion',
      operationId: 'deleteSubscriberByList',
    },
  })
  .get('/subscribers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscribersModel.getSubscriberByIdParams,
    response: { 200: SubscribersModel.getSubscriberByIdResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'handles the retrieval of a single subscriber by ID.',
      operationId: 'getSubscriberById',
    },
  })
  .put('/subscribers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubscribersModel.updateSubscriberByIdParams,
    body: 'UpdateSubscriber',
    response: { 200: SubscribersModel.updateSubscriberByIdResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'modify subscriber data',
      operationId: 'updateSubscriberById',
    },
  })
  .delete('/subscribers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscribersModel.deleteSubscriberByIdParams,
    response: { 200: SubscribersModel.deleteSubscriberByIdResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'handles subscriber deletion based on id',
      operationId: 'deleteSubscriberById',
    },
  })
  .put('/subscribers/lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriberQueryRequest',
    response: { 200: SubscribersModel.manageSubscriberListsResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'handles bulk addition or removal of subscribers',
      operationId: 'manageSubscriberLists',
    },
  })
  .put('/subscribers/lists/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubscribersModel.manageSubscriberListByIdParams,
    body: 'SubscriberQueryRequest',
    response: { 200: SubscribersModel.manageSubscriberListByIdResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'handles bulk addition or removal of subscribers for a specified list id',
      operationId: 'manageSubscriberListById',
    },
  })
  .put('/subscribers/blocklist', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriberQueryRequest',
    response: { 200: SubscribersModel.manageBlocklistBySubscriberListResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'handles blocklisting of subscriber list',
      operationId: 'manageBlocklistBySubscriberList',
    },
  })
  .put('/subscribers/:id/blocklist', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubscribersModel.manageBlocklistSubscribersByIdParams,
    body: 'SubscriberQueryRequest',
    response: { 200: SubscribersModel.manageBlocklistSubscribersByIdResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'handles the blocklisting of one or more subscribers.',
      operationId: 'manageBlocklistSubscribersById',
    },
  })
  .get('/subscribers/:id/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscribersModel.exportSubscriberDataByIDParams,
    response: { 200: 'SubscriberData' },
    detail: {
      tags: ['Subscribers'],
      description: "retrieves a subscriber's profile",
      operationId: 'exportSubscriberDataByID',
    },
  })
  .get('/subscribers/:id/bounces', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscribersModel.getSubscriberBouncesByIdParams,
    response: { 200: SubscribersModel.getSubscriberBouncesByIdResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: "retrieves a subscriber's bounce records",
      operationId: 'getSubscriberBouncesById',
    },
  })
  .delete('/subscribers/:id/bounces', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscribersModel.deleteSubscriberBouncesByIdParams,
    response: { 200: SubscribersModel.deleteSubscriberBouncesByIdResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: "deletes a subscriber's bounce records",
      operationId: 'deleteSubscriberBouncesById',
    },
  })
  .post('/subscribers/:id/optin', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscribersModel.subscriberSendOptinByIdParams,
    response: { 200: SubscribersModel.subscriberSendOptinByIdResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'sends an optin confirmation e-mail to a subscriber.',
      operationId: 'subscriberSendOptinById',
    },
  })
  .post('/subscribers/query/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriberQueryRequest',
    response: { 200: SubscribersModel.deleteSubscriberByQueryResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'bulk deletes based on an arbitrary SQL expression.',
      operationId: 'deleteSubscriberByQuery',
    },
  })
  .put('/subscribers/query/blocklist', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriberQueryRequest',
    response: { 200: SubscribersModel.blocklistSubscribersQueryResponse200 },
    detail: {
      tags: ['Subscribers'],
      description: 'bulk blocklists subscribers based on an arbitrary SQL expression.',
      operationId: 'blocklistSubscribersQuery',
    },
  })
  .put('/subscribers/query/lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriberQueryRequest',
    response: { 200: SubscribersModel.manageSubscriberListsByQueryResponse200 },
    detail: {
      tags: ['Subscribers'],
      description:
        'bulk adds/removes/unsubscribes subscribers from one or more lists based on an arbitrary SQL expression.',
      operationId: 'manageSubscriberListsByQuery',
    },
  })
