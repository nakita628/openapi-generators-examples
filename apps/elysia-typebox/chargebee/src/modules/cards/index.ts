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
  CardSchema,
} from '../../components/schemas'
import { CardsModel } from './model'

export const cards = new Elysia()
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
    Card: CardSchema,
  })
  .get('/cards/:customer-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CardsModel.retrieve_card_for_a_customerParams,
    headers: CardsModel.retrieve_card_for_a_customerHeaders,
    response: {
      200: CardsModel.retrieve_card_for_a_customerResponse200,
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
      tags: ['cards'],
      summary: 'Retrieve card for a customer',
      description:
        '#### Deprecated\n\nThis operation is obsoleted by the [Retrieve a payment source API](/docs/api/payment_sources/retrieve-a-payment-source)\n.\n\nRetrieves the credit card for the customer id.\n',
      operationId: 'retrieve_card_for_a_customer',
      security: [{ BasicAuth: [] }],
    },
  })
