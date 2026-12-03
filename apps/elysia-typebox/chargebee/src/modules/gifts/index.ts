import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  GiftSchema,
  InvoiceSchema,
  SubscriptionSchema,
} from '../../components/schemas'
import { GiftsModel } from './model'

export const gifts = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    Gift: GiftSchema,
    Invoice: InvoiceSchema,
    Subscription: SubscriptionSchema,
  })
  .post('/gifts/create_for_items', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GiftsModel.create_a_gift_subscription_for_itemsHeaders,
    body: GiftsModel.create_a_gift_subscription_for_itemsBody,
    response: {
      200: GiftsModel.create_a_gift_subscription_for_itemsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['gifts'],
      summary: 'Create a gift subscription for items',
      description:
        'Create a gift subscription with items like plans, addons, or charges and gift it to an existing customer.\n',
      operationId: 'create_a_gift_subscription_for_items',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/gifts/:gift-id/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GiftsModel.cancel_a_giftParams,
    headers: GiftsModel.cancel_a_giftHeaders,
    response: {
      200: GiftsModel.cancel_a_giftResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['gifts'],
      summary: 'Cancel a gift',
      description:
        "This API allows to cancel gifts. Only gift in 'scheduled' and 'unclaimed' states can be cancelled.\n",
      operationId: 'cancel_a_gift',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/gifts/:gift-id/update_gift', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GiftsModel.update_a_giftParams,
    headers: GiftsModel.update_a_giftHeaders,
    body: GiftsModel.update_a_giftBody,
    response: {
      200: GiftsModel.update_a_giftResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['gifts'],
      summary: 'Update a gift',
      description:
        'Updates the attributes of a gift.  \n\n### Prerequisites \\& Constraints\n\n* The gift must be in the `scheduled` [status](/docs/api/gifts/gift-object#status).\n',
      operationId: 'update_a_gift',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/gifts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GiftsModel.list_giftsQuery,
    headers: GiftsModel.list_giftsHeaders,
    response: {
      200: GiftsModel.list_giftsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['gifts'],
      summary: 'List gifts',
      description: 'Retrieves the list of gifts.\n',
      operationId: 'list_gifts',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/gifts/:gift-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GiftsModel.retrieve_a_giftParams,
    headers: GiftsModel.retrieve_a_giftHeaders,
    response: {
      200: GiftsModel.retrieve_a_giftResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['gifts'],
      summary: 'Retrieve a gift',
      description:
        "Retrieves a gift subscription. This API accepts the gift 'id' and returns the gift along with the subscription.\n",
      operationId: 'retrieve_a_gift',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/gifts/:gift-id/claim', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GiftsModel.claim_a_giftParams,
    headers: GiftsModel.claim_a_giftHeaders,
    response: {
      200: GiftsModel.claim_a_giftResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['gifts'],
      summary: 'Claim a gift',
      description:
        "Claiming a gift will move the status to 'claimed'. Only gifts in 'unclaimed' state can be claimed.\n",
      operationId: 'claim_a_gift',
      security: [{ BasicAuth: [] }],
    },
  })
