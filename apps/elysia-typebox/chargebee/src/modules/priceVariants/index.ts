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
  PriceVariantSchema,
} from '../../components/schemas'
import { PriceVariantsModel } from './model'

export const priceVariants = new Elysia()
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
    PriceVariant: PriceVariantSchema,
  })
  .post('/price_variants/:price-variant-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PriceVariantsModel.delete_a_price_variantParams,
    headers: PriceVariantsModel.delete_a_price_variantHeaders,
    response: {
      200: PriceVariantsModel.delete_a_price_variantResponse200,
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
      tags: ['price_variants'],
      summary: 'Delete a price variant',
      description:
        'Deletes the price variant. This is not allowed if price variant is attached to any [item price](/docs/api/item_prices). Once deleted, the `id` and `name` of the price variant can be reused.\n',
      operationId: 'delete_a_price_variant',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/price_variants', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PriceVariantsModel.list_price_variantsQuery,
    headers: PriceVariantsModel.list_price_variantsHeaders,
    response: {
      200: PriceVariantsModel.list_price_variantsResponse200,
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
      tags: ['price_variants'],
      summary: 'List price variants',
      description: 'This endpoint is used to retrieve a list of price variants.\n',
      operationId: 'list_price_variants',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/price_variants', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PriceVariantsModel.create_a_price_variantHeaders,
    body: PriceVariantsModel.create_a_price_variantBody,
    response: {
      200: PriceVariantsModel.create_a_price_variantResponse200,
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
      tags: ['price_variants'],
      summary: 'Create a price variant',
      description:
        'This endpoint allows the creation of a new price variant that can be attached to [item prices](/docs/api/item_prices).\n',
      operationId: 'create_a_price_variant',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/price_variants/:price-variant-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PriceVariantsModel.retrieve_a_price_variantParams,
    headers: PriceVariantsModel.retrieve_a_price_variantHeaders,
    response: {
      200: PriceVariantsModel.retrieve_a_price_variantResponse200,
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
      tags: ['price_variants'],
      summary: 'Retrieve a price variant',
      description:
        'This endpoint retrieves the details of a specific price variant using its unique identifier.\n',
      operationId: 'retrieve_a_price_variant',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/price_variants/:price-variant-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PriceVariantsModel.update_a_price_variantParams,
    headers: PriceVariantsModel.update_a_price_variantHeaders,
    body: PriceVariantsModel.update_a_price_variantBody,
    response: {
      200: PriceVariantsModel.update_a_price_variantResponse200,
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
      tags: ['price_variants'],
      summary: 'Update a price variant',
      description: 'This endpoint modifies the details of an existing price variant.\n',
      operationId: 'update_a_price_variant',
      security: [{ BasicAuth: [] }],
    },
  })
