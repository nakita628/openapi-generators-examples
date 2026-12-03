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
  VaultedPaymentMethodSchema,
} from '../../components/schemas'
import { VaultedPaymentMethodsModel } from './model'

export const vaultedPaymentMethods = new Elysia()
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
    VaultedPaymentMethod: VaultedPaymentMethodSchema,
  })
  .get('/vaulted_payment_methods/:vaulted-payment-method-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VaultedPaymentMethodsModel.retrieve_vaulted_payment_methodParams,
    headers: VaultedPaymentMethodsModel.retrieve_vaulted_payment_methodHeaders,
    response: {
      200: VaultedPaymentMethodsModel.retrieve_vaulted_payment_methodResponse200,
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
      tags: ['vaulted_payment_methods'],
      summary: 'Retrieve vaulted payment method',
      operationId: 'retrieve_vaulted_payment_method',
      security: [{ BasicAuth: [] }],
    },
  })
