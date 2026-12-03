import { Elysia } from 'elysia'
import {
  AmountSchema,
  NotifyShopperRequestSchema,
  NotifyShopperResultSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { NotifyshopperModel } from './model'

export const notifyshopper = new Elysia()
  .model({
    Amount: AmountSchema,
    NotifyShopperRequest: NotifyShopperRequestSchema,
    NotifyShopperResult: NotifyShopperResultSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/notifyShopper', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotifyShopperRequest',
    response: {
      200: 'NotifyShopperResult',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Ask issuer to notify the shopper',
      description:
        'Sends a request to the issuer so they can inform the shopper about the upcoming recurring payment. This endpoint is used only for local acquiring in India. For more information, refer to [Recurring card payments in India](https://docs.adyen.com/payment-methods/cards/cards-recurring-india).',
      operationId: 'post-notifyShopper',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
