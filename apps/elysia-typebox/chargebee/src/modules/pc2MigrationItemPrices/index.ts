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
  Pc2MigrationItemPriceSchema,
} from '../../components/schemas'
import { Pc2MigrationItemPricesModel } from './model'

export const pc2MigrationItemPrices = new Elysia()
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
    Pc2MigrationItemPrice: Pc2MigrationItemPriceSchema,
  })
  .get('/pc2_migration_item_prices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: Pc2MigrationItemPricesModel.list_pc2_migration_item_pricesQuery,
    headers: Pc2MigrationItemPricesModel.list_pc2_migration_item_pricesHeaders,
    response: {
      200: Pc2MigrationItemPricesModel.list_pc2_migration_item_pricesResponse200,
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
      tags: ['pc2_migration_item_prices'],
      summary: 'List pc2 migration item prices',
      operationId: 'list_pc2_migration_item_prices',
      security: [{ BasicAuth: [] }],
    },
  })
  .post(
    '/pc2_migration_item_prices/:pc2-migration-item-price-id/delete',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: Pc2MigrationItemPricesModel.delete_draft_item_priceParams,
      headers: Pc2MigrationItemPricesModel.delete_draft_item_priceHeaders,
      response: {
        200: Pc2MigrationItemPricesModel.delete_draft_item_priceResponse200,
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
        tags: ['pc2_migration_item_prices'],
        summary: 'Delete draft item price',
        operationId: 'delete_draft_item_price',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .get('/pc2_migration_item_prices/:pc2-migration-item-price-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: Pc2MigrationItemPricesModel.retrieve_a_pc2_migration_item_priceParams,
    headers: Pc2MigrationItemPricesModel.retrieve_a_pc2_migration_item_priceHeaders,
    response: {
      200: Pc2MigrationItemPricesModel.retrieve_a_pc2_migration_item_priceResponse200,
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
      tags: ['pc2_migration_item_prices'],
      summary: 'Retrieve a pc2 migration item price',
      operationId: 'retrieve_a_pc2_migration_item_price',
      security: [{ BasicAuth: [] }],
    },
  })
  .post(
    '/pc2_migration_item_prices/:pc2-migration-item-price-id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: Pc2MigrationItemPricesModel.update_a_pc2_migration_item_priceParams,
      headers: Pc2MigrationItemPricesModel.update_a_pc2_migration_item_priceHeaders,
      body: Pc2MigrationItemPricesModel.update_a_pc2_migration_item_priceBody,
      response: {
        200: Pc2MigrationItemPricesModel.update_a_pc2_migration_item_priceResponse200,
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
        tags: ['pc2_migration_item_prices'],
        summary: 'Update a pc2_migration_item_price',
        operationId: 'update_a_pc2_migration_item_price',
        security: [{ BasicAuth: [] }],
      },
    },
  )
