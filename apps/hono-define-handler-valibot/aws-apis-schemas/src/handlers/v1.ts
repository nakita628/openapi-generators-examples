import { Hono } from 'hono'
import {
  getV1DiscoverersHandler,
  postV1DiscoverersHandler,
  getV1RegistriesNameRegistryNameHandler,
  putV1RegistriesNameRegistryNameHandler,
  postV1RegistriesNameRegistryNameHandler,
  deleteV1RegistriesNameRegistryNameHandler,
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler,
  putV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler,
  postV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler,
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler,
  getV1DiscoverersIdDiscovererIdHandler,
  putV1DiscoverersIdDiscovererIdHandler,
  deleteV1DiscoverersIdDiscovererIdHandler,
  getV1PolicyHandler,
  putV1PolicyHandler,
  deleteV1PolicyHandler,
  deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersionHandler,
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageHandler,
  postV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageHandler,
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeHandler,
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceHandler,
  postV1DiscoverHandler,
  getV1RegistriesHandler,
  getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsHandler,
  getV1RegistriesNameRegistryNameSchemasHandler,
  getV1RegistriesNameRegistryNameSchemasSearchKeywordsHandler,
  postV1DiscoverersIdDiscovererIdStartHandler,
  postV1DiscoverersIdDiscovererIdStopHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/discoverers',
    getV1DiscoverersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/discoverers',
    postV1DiscoverersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/registries/name/:registryName',
    getV1RegistriesNameRegistryNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/registries/name/:registryName',
    putV1RegistriesNameRegistryNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registries/name/:registryName',
    postV1RegistriesNameRegistryNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/registries/name/:registryName',
    deleteV1RegistriesNameRegistryNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/registries/name/:registryName/schemas/name/:schemaName',
    getV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/registries/name/:registryName/schemas/name/:schemaName',
    putV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/registries/name/:registryName/schemas/name/:schemaName',
    postV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/registries/name/:registryName/schemas/name/:schemaName',
    deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/discoverers/id/:discovererId',
    getV1DiscoverersIdDiscovererIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/discoverers/id/:discovererId',
    putV1DiscoverersIdDiscovererIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/discoverers/id/:discovererId',
    deleteV1DiscoverersIdDiscovererIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/policy',
    getV1PolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/policy',
    putV1PolicyHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/policy',
    deleteV1PolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/registries/name/:registryName/schemas/name/:schemaName/version/:schemaVersion',
    deleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/registries/name/:registryName/schemas/name/:schemaName/language/:language',
    getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/registries/name/:registryName/schemas/name/:schemaName/language/:language',
    postV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/registries/name/:registryName/schemas/name/:schemaName/export#type',
    getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/registries/name/:registryName/schemas/name/:schemaName/language/:language/source',
    getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/discover',
    postV1DiscoverHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/registries',
    getV1RegistriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/registries/name/:registryName/schemas/name/:schemaName/versions',
    getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/registries/name/:registryName/schemas',
    getV1RegistriesNameRegistryNameSchemasHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/registries/name/:registryName/schemas/search#keywords',
    getV1RegistriesNameRegistryNameSchemasSearchKeywordsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/discoverers/id/:discovererId/start',
    postV1DiscoverersIdDiscovererIdStartHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/discoverers/id/:discovererId/stop',
    postV1DiscoverersIdDiscovererIdStopHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
