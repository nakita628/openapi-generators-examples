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
  CurrencySchema,
} from '../../components/schemas'
import { CurrenciesModel } from './model'

export const currencies = new Elysia()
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
    Currency: CurrencySchema,
  })
  .post('/currencies/:site-currency-id/add_schedule', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CurrenciesModel.add_scheduleParams,
    headers: CurrenciesModel.add_scheduleHeaders,
    body: CurrenciesModel.add_scheduleBody,
    response: {
      200: CurrenciesModel.add_scheduleResponse200,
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
      tags: ['currencies'],
      summary: 'Add schedule',
      description:
        'This API is used to schedule exchange rate modification for a `manual`\n`forex_type`\ncurrency.\n',
      operationId: 'add_schedule',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/currencies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CurrenciesModel.add_a_new_currencyHeaders,
    body: CurrenciesModel.add_a_new_currencyBody,
    response: {
      200: CurrenciesModel.add_a_new_currencyResponse200,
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
      tags: ['currencies'],
      summary: 'Add a new currency',
      description:
        'This API is used to add a new currency to your Chargebee site. Prior to using this API, ensure that the [multi-currency feature](https://www.chargebee.com/docs/2.0/multi-currency-pricing.html#1-adding-and-managing-currencies)\nis enabled.\nIf the `forex_type`\nis set to `manual`\n, you can specify the `manual_exchange_rate`\n. Additionally, the currency code provided must adhere to the three-letter ISO standard currency codes.\n',
      operationId: 'add_a_new_currency',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/currencies/:site-currency-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CurrenciesModel.retrieve_a_currencyParams,
    headers: CurrenciesModel.retrieve_a_currencyHeaders,
    response: {
      200: CurrenciesModel.retrieve_a_currencyResponse200,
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
      tags: ['currencies'],
      summary: 'Retrieve a currency',
      description:
        'This API is used to retrieve an individual currency object configured within this site.\n',
      operationId: 'retrieve_a_currency',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/currencies/:site-currency-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CurrenciesModel.update_a_currencyParams,
    headers: CurrenciesModel.update_a_currencyHeaders,
    body: CurrenciesModel.update_a_currencyBody,
    response: {
      200: CurrenciesModel.update_a_currencyResponse200,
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
      tags: ['currencies'],
      summary: 'Update a currency',
      description:
        'This API is used to update the configured currencies within your Chargebee site.\nAdditionally, If the `forex_type`\nis set to `manual`\n, you can specify the `manual_exchange_rate`\n.\n',
      operationId: 'update_a_currency',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/currencies/:site-currency-id/remove_schedule', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CurrenciesModel.remove_scheduleParams,
    headers: CurrenciesModel.remove_scheduleHeaders,
    response: {
      200: CurrenciesModel.remove_scheduleResponse200,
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
      tags: ['currencies'],
      summary: 'Remove schedule',
      description: 'This API allows you to remove a scheduled exchange rate from a currency.\n',
      operationId: 'remove_schedule',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/currencies/list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CurrenciesModel.list_currenciesQuery,
    headers: CurrenciesModel.list_currenciesHeaders,
    response: {
      200: CurrenciesModel.list_currenciesResponse200,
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
      tags: ['currencies'],
      summary: 'List currencies',
      description:
        'This API is used to retrieve the list of all currencies currently configured within the site.\n',
      operationId: 'list_currencies',
      security: [{ BasicAuth: [] }],
    },
  })
