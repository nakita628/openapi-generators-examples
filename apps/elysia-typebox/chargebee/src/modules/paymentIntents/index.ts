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
  PaymentIntentSchema,
} from '../../components/schemas'
import { PaymentIntentsModel } from './model'

export const paymentIntents = new Elysia()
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
    PaymentIntent: PaymentIntentSchema,
  })
  .get('/payment_intents/:payment-intent-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PaymentIntentsModel.retrieve_a_payment_intentParams,
    headers: PaymentIntentsModel.retrieve_a_payment_intentHeaders,
    response: {
      200: PaymentIntentsModel.retrieve_a_payment_intentResponse200,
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
      tags: ['payment_intents'],
      summary: 'Retrieve a payment intent',
      description: 'Retrieves the PaymentIntent resource.\n',
      operationId: 'retrieve_a_payment_intent',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/payment_intents/:payment-intent-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PaymentIntentsModel.update_a_payment_intentParams,
    headers: PaymentIntentsModel.update_a_payment_intentHeaders,
    body: PaymentIntentsModel.update_a_payment_intentBody,
    response: {
      200: PaymentIntentsModel.update_a_payment_intentResponse200,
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
      tags: ['payment_intents'],
      summary: 'Update a payment intent',
      description:
        'Updating properties on a PaymentIntent object. All the subsequent 3DS transaction attempts will have the updated values.\n',
      operationId: 'update_a_payment_intent',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/payment_intents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PaymentIntentsModel.create_a_payment_intentHeaders,
    body: PaymentIntentsModel.create_a_payment_intentBody,
    response: {
      200: PaymentIntentsModel.create_a_payment_intentResponse200,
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
      tags: ['payment_intents'],
      summary: 'Create a payment intent',
      description:
        'Creates a PaymentIntent object. This is to be used with Chargebee.js API to complete the 3DS flow for new or stored cards.\n\nWhile creating, specify the appropriate gateway account and amount. Exact amount can be estimated using our [Estimate API](/docs/api/estimates).\n\n#### Customer resource lookup and creation\n\nWhen [customer[id]](/docs/api/payment_intents/create-a-payment-intent#customer_id) is provided for this operation, it is looked up by Chargebee, and if found, the payment_intent is created for it. If not found, the `payment_intent` is created without any customer association and will be available for any customer.\n\n##### Multiple business entities\n\nIf multiple [business entities](/docs/api/advanced-features) are created for the site, the customer resource lookup and creation happen within the [context](/docs/api/advanced-features) of the business entity [specified](/docs/api/advanced-features#mbe-header-main) in this API call. If no business entity is specified, the customer resource lookup is performed within the [site context](/docs/api/advanced-features), and if not found, the resource is created for the [default business entity](/docs/api/advanced-features) of the site.\n',
      operationId: 'create_a_payment_intent',
      security: [{ BasicAuth: [] }],
    },
  })
