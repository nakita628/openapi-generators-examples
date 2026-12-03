import { Elysia } from 'elysia'
import {
  BlankProblemSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  SubscriptionReactivationSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { SubscriptionReactivationsModel } from './model'

export const subscriptionReactivations = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    SubscriptionReactivation: SubscriptionReactivationSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/subscription-reactivations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SubscriptionReactivationsModel.GetSubscriptionReactivationCollectionQuery,
    headers: SubscriptionReactivationsModel.GetSubscriptionReactivationCollectionHeaders,
    response: {
      200: SubscriptionReactivationsModel.GetSubscriptionReactivationCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Retrieve a list of reactivations',
      description: 'Retrieve a list of reactivations for all subscriptions.',
      operationId: 'GetSubscriptionReactivationCollection',
    },
  })
  .post('/subscription-reactivations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SubscriptionReactivationsModel.PostSubscriptionReactivationHeaders,
    body: 'SubscriptionReactivation',
    response: { 201: 'SubscriptionReactivation', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Orders'],
      summary: 'Reactivate an order',
      description: 'Reactivate a subscription.',
      operationId: 'PostSubscriptionReactivation',
    },
  })
  .get('/subscription-reactivations/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionReactivationsModel.GetSubscriptionReactivationParams,
    headers: SubscriptionReactivationsModel.GetSubscriptionReactivationHeaders,
    response: { 200: 'SubscriptionReactivation', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Orders'],
      summary: 'Retrieve an order reactivation',
      description: 'Retrieve an order reactivation with specified identifier string.',
      operationId: 'GetSubscriptionReactivation',
    },
  })
