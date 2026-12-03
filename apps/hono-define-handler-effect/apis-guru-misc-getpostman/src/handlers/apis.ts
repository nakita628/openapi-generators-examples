import { Hono } from 'hono'
import {
  getApisHandler,
  postApisHandler,
  getApisApiIdHandler,
  putApisApiIdHandler,
  deleteApisApiIdHandler,
  getApisApiIdVersionsHandler,
  postApisApiIdVersionsHandler,
  getApisApiIdVersionsApiVersionIdHandler,
  putApisApiIdVersionsApiVersionIdHandler,
  deleteApisApiIdVersionsApiVersionIdHandler,
  getApisApiIdVersionsApiVersionIdContracttestHandler,
  getApisApiIdVersionsApiVersionIdDocumentationHandler,
  getApisApiIdVersionsApiVersionIdEnvironmentHandler,
  getApisApiIdVersionsApiVersionIdIntegrationtestHandler,
  getApisApiIdVersionsApiVersionIdMonitorHandler,
  getApisApiIdVersionsApiVersionIdRelationsHandler,
  postApisApiIdVersionsApiVersionIdRelationsHandler,
  postApisApiIdVersionsApiVersionIdSchemasHandler,
  getApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler,
  putApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler,
  postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsHandler,
  getApisApiIdVersionsApiVersionIdTestsuiteHandler,
  putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis',
    getApisHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis',
    postApisHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/:apiId',
    getApisApiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/:apiId',
    putApisApiIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/:apiId',
    deleteApisApiIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/:apiId/versions',
    getApisApiIdVersionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/:apiId/versions',
    postApisApiIdVersionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId',
    getApisApiIdVersionsApiVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId',
    putApisApiIdVersionsApiVersionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/:apiId/versions/:apiVersionId',
    deleteApisApiIdVersionsApiVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/contracttest',
    getApisApiIdVersionsApiVersionIdContracttestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/documentation',
    getApisApiIdVersionsApiVersionIdDocumentationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/environment',
    getApisApiIdVersionsApiVersionIdEnvironmentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/integrationtest',
    getApisApiIdVersionsApiVersionIdIntegrationtestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/monitor',
    getApisApiIdVersionsApiVersionIdMonitorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/relations',
    getApisApiIdVersionsApiVersionIdRelationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/relations',
    postApisApiIdVersionsApiVersionIdRelationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas',
    postApisApiIdVersionsApiVersionIdSchemasHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    getApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    putApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId/collections',
    postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/testsuite',
    getApisApiIdVersionsApiVersionIdTestsuiteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/:entityType/:entityId/syncWithSchema',
    putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
