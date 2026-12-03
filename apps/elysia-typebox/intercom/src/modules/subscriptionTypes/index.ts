import { Elysia } from 'elysia'
import {
  ErrorSchema,
  SubscriptionTypeSchema,
  SubscriptionTypeListSchema,
  TranslationSchema,
} from '../../components/schemas'
import { SubscriptionTypesModel } from './model'

export const subscriptionTypes = new Elysia()
  .model({
    Error: ErrorSchema,
    SubscriptionType: SubscriptionTypeSchema,
    SubscriptionTypeList: SubscriptionTypeListSchema,
    Translation: TranslationSchema,
  })
  .get('/subscription_types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SubscriptionTypesModel.listSubscriptionTypesHeaders,
    response: { 200: 'SubscriptionTypeList', 401: 'Error' },
    detail: {
      tags: ['Subscription Types'],
      summary: 'List subscription types',
      description:
        'You can list all subscription types. A list of subscription type objects will be returned.\n\nRequires the `read_users_companies` OAuth scope.\n',
      operationId: 'listSubscriptionTypes',
    },
  })
  .get('/subscription_types/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SubscriptionTypesModel.getSubscriptionTypeParams,
    headers: SubscriptionTypesModel.getSubscriptionTypeHeaders,
    response: { 200: 'SubscriptionType', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Subscription Types'],
      summary: 'Retrieve a subscription type',
      description:
        'You can fetch the details of a single subscription type by making a GET request to `https://api.intercom.io/subscription_types/<id>`.\n\nRequires the `read_users_companies` OAuth scope.\n',
      operationId: 'getSubscriptionType',
    },
  })
