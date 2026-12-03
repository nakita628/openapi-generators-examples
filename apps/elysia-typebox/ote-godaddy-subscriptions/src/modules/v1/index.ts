import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorFieldSchema,
  ErrorLimitSchema,
  PaginationSchema,
  ProductGroupSchema,
  SubscriptionSchema,
  SubscriptionAddonSchema,
  SubscriptionBillingSchema,
  SubscriptionListSchema,
  SubscriptionProductSchema,
  SubscriptionRelationsSchema,
  SubscriptionUpdateSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorField: ErrorFieldSchema,
    ErrorLimit: ErrorLimitSchema,
    Pagination: PaginationSchema,
    ProductGroup: ProductGroupSchema,
    Subscription: SubscriptionSchema,
    SubscriptionAddon: SubscriptionAddonSchema,
    SubscriptionBilling: SubscriptionBillingSchema,
    SubscriptionList: SubscriptionListSchema,
    SubscriptionProduct: SubscriptionProductSchema,
    SubscriptionRelations: SubscriptionRelationsSchema,
    SubscriptionUpdate: SubscriptionUpdateSchema,
  })
  .get('/v1/subscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.listQuery,
    headers: V1Model.listHeaders,
    response: {
      200: 'SubscriptionList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Retrieve a list of Subscriptions for the specified Shopper',
      operationId: 'list',
    },
  })
  .get('/v1/subscriptions/productGroups', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.productGroupsHeaders,
    response: {
      200: V1Model.productGroupsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Retrieve a list of ProductGroups for the specified Shopper',
      operationId: 'productGroups',
    },
  })
  .get('/v1/subscriptions/:subscriptionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.getParams,
    headers: V1Model.getHeaders,
    response: {
      200: 'Subscription',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Retrieve details for the specified Subscription',
      operationId: 'get',
    },
  })
  .delete('/v1/subscriptions/:subscriptionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelParams,
    headers: V1Model.cancelHeaders,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
      504: 'Error',
    },
    detail: { tags: ['v1'], summary: 'Cancel the specified Subscription', operationId: 'cancel' },
  })
  .patch('/v1/subscriptions/:subscriptionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateParams,
    body: 'SubscriptionUpdate',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Update details for the specified Subscription',
      description:
        'Only Subscription properties that can be changed without immediate financial impact can be modified via PATCH, whereas some properties can be changed by purchasing a renewal<br/><strong>This endpoint only supports JWT authentication</strong>',
      operationId: 'update',
    },
  })
