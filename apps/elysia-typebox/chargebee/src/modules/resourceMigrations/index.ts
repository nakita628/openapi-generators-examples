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
  ResourceMigrationSchema,
} from '../../components/schemas'
import { ResourceMigrationsModel } from './model'

export const resourceMigrations = new Elysia()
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
    ResourceMigration: ResourceMigrationSchema,
  })
  .get('/resource_migrations/retrieve_latest', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ResourceMigrationsModel.retrieve_latest_migration_detailsQuery,
    headers: ResourceMigrationsModel.retrieve_latest_migration_detailsHeaders,
    response: {
      200: ResourceMigrationsModel.retrieve_latest_migration_detailsResponse200,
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
      tags: ['resource_migrations'],
      summary: 'Retrieve latest migration details',
      description: 'Gets the last migration details.\n',
      operationId: 'retrieve_latest_migration_details',
      security: [{ BasicAuth: [] }],
    },
  })
