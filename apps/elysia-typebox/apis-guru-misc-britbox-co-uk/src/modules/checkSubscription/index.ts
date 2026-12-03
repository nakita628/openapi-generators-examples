import { Elysia } from 'elysia'
import { ServiceErrorSchema, SubscriptionDetailsSchema } from '../../components/schemas'
import { CheckSubscriptionModel } from './model'

export const checkSubscription = new Elysia()
  .model({ ServiceError: ServiceErrorSchema, SubscriptionDetails: SubscriptionDetailsSchema })
  .get('/check-subscription/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CheckSubscriptionModel.getSubscriptionDataParams,
    response: {
      200: 'SubscriptionDetails',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['support'],
      description: 'Returns the details of subscription data for a user with specified id.',
      operationId: 'getSubscriptionData',
    },
  })
