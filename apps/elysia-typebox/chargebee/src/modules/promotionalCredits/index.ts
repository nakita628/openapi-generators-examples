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
  CustomerSchema,
  PromotionalCreditSchema,
} from '../../components/schemas'
import { PromotionalCreditsModel } from './model'

export const promotionalCredits = new Elysia()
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
    Customer: CustomerSchema,
    PromotionalCredit: PromotionalCreditSchema,
  })
  .get('/promotional_credits/:account-credit-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PromotionalCreditsModel.retrieve_a_promotional_creditParams,
    headers: PromotionalCreditsModel.retrieve_a_promotional_creditHeaders,
    response: {
      200: PromotionalCreditsModel.retrieve_a_promotional_creditResponse200,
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
      tags: ['promotional_credits'],
      summary: 'Retrieve a promotional credit',
      description:
        'This endpoint retrieves the promotional credit based on the promotional credit id\n',
      operationId: 'retrieve_a_promotional_credit',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/promotional_credits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PromotionalCreditsModel.list_promotional_creditsQuery,
    headers: PromotionalCreditsModel.list_promotional_creditsHeaders,
    response: {
      200: PromotionalCreditsModel.list_promotional_creditsResponse200,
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
      tags: ['promotional_credits'],
      summary: 'List promotional credits',
      description: 'This endpoint lists the promotional credits set for a customer\n',
      operationId: 'list_promotional_credits',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/promotional_credits/deduct', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PromotionalCreditsModel.deduct_promotional_creditsHeaders,
    body: PromotionalCreditsModel.deduct_promotional_creditsBody,
    response: {
      200: PromotionalCreditsModel.deduct_promotional_creditsResponse200,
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
      tags: ['promotional_credits'],
      summary: 'Deduct promotional credits',
      description:
        "This API call can be used to deduct promotional credits for a customer. [Learn more about Promotional Credits](https://www.chargebee.com/docs/2.0/credit-notes.html#creating-promotional-credits).\n\nFor example, if a customer has a credit balance of $20, if you pass the **amount** as $5, then the customer's credit balance would become $15.\n\nIf you do not pass any amount as the input parameter then, it will deduct the whole available amount from the credit balance.\n",
      operationId: 'deduct_promotional_credits',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/promotional_credits/set', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PromotionalCreditsModel.set_promotional_creditsHeaders,
    body: PromotionalCreditsModel.set_promotional_creditsBody,
    response: {
      200: PromotionalCreditsModel.set_promotional_creditsResponse200,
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
      tags: ['promotional_credits'],
      summary: 'Set promotional credits',
      description:
        'This API call can be used to set the promotional credits balance of a customer. [Learn more about Promotional Credits](https://www.chargebee.com/docs/2.0/credit-notes.html#creating-promotional-credits).\n\nFor example,\n\n* If a customer has a credit balance of $10 and if you would like to set the balance to $100, you could pass the **amount** as $100.\n* If a customer has a credit balance of $10 and if you would like to set the balance to $5, you could pass the **amount** as $5.\n* If a customer has a credit balance of $10 and if you would like to clear the balance, you could pass the **amount** as $0.\n',
      operationId: 'set_promotional_credits',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/promotional_credits/add', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PromotionalCreditsModel.add_promotional_creditsHeaders,
    body: PromotionalCreditsModel.add_promotional_creditsBody,
    response: {
      200: PromotionalCreditsModel.add_promotional_creditsResponse200,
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
      tags: ['promotional_credits'],
      summary: 'Add promotional credits',
      description:
        "This API call can be used to add promotional credits to a customer. [Learn more about Promotional Credits](https://www.chargebee.com/docs/2.0/credit-notes.html#creating-promotional-credits).\n\nFor example, if a customer has credits of $10, if you pass the **amount** as $10, then the customer's credit balance would become $20.\n",
      operationId: 'add_promotional_credits',
      security: [{ BasicAuth: [] }],
    },
  })
