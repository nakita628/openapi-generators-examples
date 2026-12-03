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
  TokenSchema,
} from '../../components/schemas'
import { TokensModel } from './model'

export const tokens = new Elysia()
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
    Token: TokenSchema,
  })
  .post('/tokens/create_using_temp_token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TokensModel.create_using_vault_temp_tokenHeaders,
    body: TokensModel.create_using_vault_temp_tokenBody,
    response: {
      200: TokensModel.create_using_vault_temp_tokenResponse200,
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
      tags: ['tokens'],
      summary: 'Create using vault temp token',
      description:
        'Generate a token using the one time token created by payment gateways for any specific payment method.\n',
      operationId: 'create_using_vault_temp_token',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/tokens/create_for_card', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TokensModel.create_a_card_payment_method_tokenHeaders,
    body: TokensModel.create_a_card_payment_method_tokenBody,
    response: {
      200: TokensModel.create_a_card_payment_method_tokenResponse200,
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
      tags: ['tokens'],
      summary: 'Create a card payment method token',
      description: 'Generate a token that holds card related information.\n',
      operationId: 'create_a_card_payment_method_token',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/tokens/:cb-token-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TokensModel.retrieve_a_tokenParams,
    headers: TokensModel.retrieve_a_tokenHeaders,
    response: {
      200: TokensModel.retrieve_a_tokenResponse200,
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
      tags: ['tokens'],
      summary: 'Retrieve a token',
      description: 'Retrieve a token using token ID.\n',
      operationId: 'retrieve_a_token',
      security: [{ BasicAuth: [] }],
    },
  })
