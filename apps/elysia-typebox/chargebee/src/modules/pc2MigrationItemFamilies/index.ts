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
  Pc2MigrationItemFamilySchema,
} from '../../components/schemas'
import { Pc2MigrationItemFamiliesModel } from './model'

export const pc2MigrationItemFamilies = new Elysia()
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
    Pc2MigrationItemFamily: Pc2MigrationItemFamilySchema,
  })
  .post(
    '/pc2_migration_item_families/:pc2-migration-item-family-id/delete',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: Pc2MigrationItemFamiliesModel.delete_draft_familyParams,
      headers: Pc2MigrationItemFamiliesModel.delete_draft_familyHeaders,
      response: {
        200: Pc2MigrationItemFamiliesModel.delete_draft_familyResponse200,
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
        tags: ['pc2_migration_item_families'],
        summary: 'Delete draft family',
        operationId: 'delete_draft_family',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .get('/pc2_migration_item_families/:pc2-migration-item-family-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: Pc2MigrationItemFamiliesModel.retrieve_a_pc2_migration_item_familyParams,
    headers: Pc2MigrationItemFamiliesModel.retrieve_a_pc2_migration_item_familyHeaders,
    response: {
      200: Pc2MigrationItemFamiliesModel.retrieve_a_pc2_migration_item_familyResponse200,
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
      tags: ['pc2_migration_item_families'],
      summary: 'Retrieve a pc2 migration item family',
      operationId: 'retrieve_a_pc2_migration_item_family',
      security: [{ BasicAuth: [] }],
    },
  })
  .post(
    '/pc2_migration_item_families/:pc2-migration-item-family-id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: Pc2MigrationItemFamiliesModel.update_a_pc2_migration_item_familyParams,
      headers: Pc2MigrationItemFamiliesModel.update_a_pc2_migration_item_familyHeaders,
      body: Pc2MigrationItemFamiliesModel.update_a_pc2_migration_item_familyBody,
      response: {
        200: Pc2MigrationItemFamiliesModel.update_a_pc2_migration_item_familyResponse200,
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
        tags: ['pc2_migration_item_families'],
        summary: 'Update a pc2_migration_item_family',
        operationId: 'update_a_pc2_migration_item_family',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .get('/pc2_migration_item_families', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: Pc2MigrationItemFamiliesModel.list_pc2_migration_item_familiesQuery,
    headers: Pc2MigrationItemFamiliesModel.list_pc2_migration_item_familiesHeaders,
    response: {
      200: Pc2MigrationItemFamiliesModel.list_pc2_migration_item_familiesResponse200,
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
      tags: ['pc2_migration_item_families'],
      summary: 'List pc2 migration item families',
      operationId: 'list_pc2_migration_item_families',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/pc2_migration_item_families', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: Pc2MigrationItemFamiliesModel.create_a_pc2_migration_item_familyHeaders,
    body: Pc2MigrationItemFamiliesModel.create_a_pc2_migration_item_familyBody,
    response: {
      200: Pc2MigrationItemFamiliesModel.create_a_pc2_migration_item_familyResponse200,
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
      tags: ['pc2_migration_item_families'],
      summary: 'Create a pc2_migration_item_family',
      operationId: 'create_a_pc2_migration_item_family',
      security: [{ BasicAuth: [] }],
    },
  })
