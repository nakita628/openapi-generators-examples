import { Elysia } from 'elysia'
import { PublicModel } from './model'

export const publicModule = new Elysia()
  .get('/public/lists', () => { throw new Error('Not implemented') }, {
    response: { 200: PublicModel.getPublicListsResponse200 },
    detail: {
      tags: ['Public'],
      description: 'returns the list of public lists with minimal fields',
      operationId: 'getPublicLists',
    },
  })
  .post('/public/subscription', ({ body }) => { throw new Error('Not implemented') }, {
    body: PublicModel.handlePublicSubscriptionBody,
    response: { 200: PublicModel.handlePublicSubscriptionResponse200 },
    detail: {
      tags: ['Public'],
      description:
        'Requires app.enable_public_subscription_api (disabled by default). Independent of the public subscription page and does not enforce CAPTCHA. Configure rate limits or access restrictions at your reverse proxy as needed.',
      operationId: 'handlePublicSubscription',
    },
  })
