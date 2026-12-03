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
  Pc2MigrationSchema,
} from '../../components/schemas'
import { Pc2MigrationsModel } from './model'

export const pc2Migrations = new Elysia()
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
    Pc2Migration: Pc2MigrationSchema,
  })
  .post('/pc2_migrations/:pc2-migration-id/contact_support', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: Pc2MigrationsModel.contact_support_a_pc2_migrationParams,
    headers: Pc2MigrationsModel.contact_support_a_pc2_migrationHeaders,
    response: {
      200: Pc2MigrationsModel.contact_support_a_pc2_migrationResponse200,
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
      tags: ['pc2_migrations'],
      summary: 'Contact_support a pc2_migration',
      operationId: 'contact_support_a_pc2_migration',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/pc2_migrations/:pc2-migration-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: Pc2MigrationsModel.retrieve_a_pc2_migrationParams,
    headers: Pc2MigrationsModel.retrieve_a_pc2_migrationHeaders,
    response: {
      200: Pc2MigrationsModel.retrieve_a_pc2_migrationResponse200,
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
      tags: ['pc2_migrations'],
      summary: 'Retrieve a pc2 migration',
      operationId: 'retrieve_a_pc2_migration',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/pc2_migrations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: Pc2MigrationsModel.create_a_pc2_migrationHeaders,
    response: {
      200: Pc2MigrationsModel.create_a_pc2_migrationResponse200,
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
      tags: ['pc2_migrations'],
      summary: 'Create a pc2_migration',
      operationId: 'create_a_pc2_migration',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/pc2_migrations/:pc2-migration-id/initiate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: Pc2MigrationsModel.initiate_a_pc2_migrationParams,
    headers: Pc2MigrationsModel.initiate_a_pc2_migrationHeaders,
    response: {
      200: Pc2MigrationsModel.initiate_a_pc2_migrationResponse200,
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
      tags: ['pc2_migrations'],
      summary: 'Initiate a pc2_migration',
      operationId: 'initiate_a_pc2_migration',
      security: [{ BasicAuth: [] }],
    },
  })
