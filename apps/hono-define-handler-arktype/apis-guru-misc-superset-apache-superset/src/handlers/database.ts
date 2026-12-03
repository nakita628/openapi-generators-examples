import { Hono } from 'hono'
import {
  getDatabaseIndexHandler,
  postDatabaseIndexHandler,
  getDatabaseInfoHandler,
  getDatabaseAvailableIndexHandler,
  getDatabaseExportIndexHandler,
  postDatabaseImportIndexHandler,
  postDatabaseTestConnectionHandler,
  postDatabaseValidateParametersHandler,
  getDatabasePkHandler,
  putDatabasePkHandler,
  deleteDatabasePkHandler,
  getDatabasePkFunctionNamesIndexHandler,
  getDatabasePkRelatedObjectsIndexHandler,
  getDatabasePkSchemasIndexHandler,
  getDatabasePkSelectStarTableNameIndexHandler,
  getDatabasePkSelectStarTableNameSchemaNameIndexHandler,
  getDatabasePkTableTableNameSchemaNameIndexHandler,
} from '../routes'

export const databaseHandler = new Hono()
  .get(
    '/database/',
    getDatabaseIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/database/',
    postDatabaseIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/database/_info',
    getDatabaseInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/database/available/',
    getDatabaseAvailableIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/database/export/',
    getDatabaseExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/database/import/',
    postDatabaseImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/database/test_connection',
    postDatabaseTestConnectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/database/validate_parameters',
    postDatabaseValidateParametersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/database/:pk',
    getDatabasePkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/database/:pk',
    putDatabasePkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/database/:pk',
    deleteDatabasePkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/database/:pk/function_names/',
    getDatabasePkFunctionNamesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/database/:pk/related_objects/',
    getDatabasePkRelatedObjectsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/database/:pk/schemas/',
    getDatabasePkSchemasIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/database/:pk/select_star/:table_name/',
    getDatabasePkSelectStarTableNameIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/database/:pk/select_star/:table_name/:schema_name/',
    getDatabasePkSelectStarTableNameSchemaNameIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/database/:pk/table/:table_name/:schema_name/',
    getDatabasePkTableTableNameSchemaNameIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
