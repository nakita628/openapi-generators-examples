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
  DifferentialPriceSchema,
} from '../../components/schemas'
import { DifferentialPricesModel } from './model'

export const differentialPrices = new Elysia()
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
    DifferentialPrice: DifferentialPriceSchema,
  })
  .post('/differential_prices/:differential-price-id/delete', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DifferentialPricesModel.delete_a_differential_priceParams,
    headers: DifferentialPricesModel.delete_a_differential_priceHeaders,
    body: DifferentialPricesModel.delete_a_differential_priceBody,
    response: {
      200: DifferentialPricesModel.delete_a_differential_priceResponse200,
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
      tags: ['differential_prices'],
      summary: 'Delete a differential price',
      description:
        'Delete a differential price using a `differential_price_id`\nand `item_price_id`\n.\n',
      operationId: 'delete_a_differential_price',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/differential_prices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DifferentialPricesModel.list_differential_pricesQuery,
    headers: DifferentialPricesModel.list_differential_pricesHeaders,
    response: {
      200: DifferentialPricesModel.list_differential_pricesResponse200,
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
      tags: ['differential_prices'],
      summary: 'List differential prices',
      description:
        'Returns a list of differential prices satisfying **all** the conditions specified in the filter parameters below. The list is sorted by the date of creation in descending order (latest first).\n',
      operationId: 'list_differential_prices',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/differential_prices/:differential-price-id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DifferentialPricesModel.retrieve_a_differential_priceParams,
    query: DifferentialPricesModel.retrieve_a_differential_priceQuery,
    headers: DifferentialPricesModel.retrieve_a_differential_priceHeaders,
    response: {
      200: DifferentialPricesModel.retrieve_a_differential_priceResponse200,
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
      tags: ['differential_prices'],
      summary: 'Retrieve a differential price',
      description:
        'Retrieve a differential price using a `differential_price_id`\nand `item_price_id`\n.\n',
      operationId: 'retrieve_a_differential_price',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/differential_prices/:differential-price-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DifferentialPricesModel.update_a_differential_priceParams,
    headers: DifferentialPricesModel.update_a_differential_priceHeaders,
    body: DifferentialPricesModel.update_a_differential_priceBody,
    response: {
      200: DifferentialPricesModel.update_a_differential_priceResponse200,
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
      tags: ['differential_prices'],
      summary: 'Update a differential price',
      description:
        'Update a differential price using a `differential_price_id`\nand `item_price_id`\n.\n',
      operationId: 'update_a_differential_price',
      security: [{ BasicAuth: [] }],
    },
  })
