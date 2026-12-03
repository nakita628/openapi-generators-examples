import { Elysia, t } from 'elysia'
import {
  BlankProblemSchema,
  CurrencyCodeSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  SubscriptionCancellationSchema,
  UpcomingInvoiceItemSchema,
  UpcomingInvoiceItemCollectionSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { SubscriptionCancellationsModel } from './model'

export const subscriptionCancellations = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    CurrencyCode: CurrencyCodeSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    SubscriptionCancellation: SubscriptionCancellationSchema,
    UpcomingInvoiceItem: UpcomingInvoiceItemSchema,
    UpcomingInvoiceItemCollection: UpcomingInvoiceItemCollectionSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/subscription-cancellations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SubscriptionCancellationsModel.GetSubscriptionCancellationCollectionQuery,
    headers: SubscriptionCancellationsModel.GetSubscriptionCancellationCollectionHeaders,
    response: {
      200: SubscriptionCancellationsModel.GetSubscriptionCancellationCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Retrieve a list of cancellations',
      description: 'Retrieve a list of cancellations for all subscriptions.',
      operationId: 'GetSubscriptionCancellationCollection',
    },
  })
  .post('/subscription-cancellations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SubscriptionCancellationsModel.PostSubscriptionCancellationHeaders,
    body: 'SubscriptionCancellation',
    response: { 201: 'SubscriptionCancellation', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Orders'],
      summary: 'Cancel an order',
      description: 'Cancel an order or preview the cancellation parameters before that.',
      operationId: 'PostSubscriptionCancellation',
    },
  })
  .get('/subscription-cancellations/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionCancellationsModel.GetSubscriptionCancellationParams,
    headers: SubscriptionCancellationsModel.GetSubscriptionCancellationHeaders,
    response: { 200: 'SubscriptionCancellation', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Orders'],
      summary: 'Retrieve an order сancellation',
      description: 'Retrieve an order сancellation with specified identifier string.',
      operationId: 'GetSubscriptionCancellation',
    },
  })
  .put('/subscription-cancellations/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionCancellationsModel.PutSubscriptionCancellationParams,
    headers: SubscriptionCancellationsModel.PutSubscriptionCancellationHeaders,
    body: 'SubscriptionCancellation',
    response: {
      200: 'SubscriptionCancellation',
      201: 'SubscriptionCancellation',
      401: 'Error',
      403: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Cancel an order',
      description: 'Cancel a subscription.',
      operationId: 'PutSubscriptionCancellation',
    },
  })
  .delete('/subscription-cancellations/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionCancellationsModel.DeleteSubscriptionCancellationParams,
    headers: SubscriptionCancellationsModel.DeleteSubscriptionCancellationHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Orders'],
      summary: 'Delete a cancellation',
      description: "Delete an order's cancellation. Only draft can be deleted.",
      operationId: 'DeleteSubscriptionCancellation',
    },
  })
