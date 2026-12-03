import { Hono } from 'hono'
import {
  getDataConnectorsHandler,
  postDataConnectorsHandler,
  getDataConnectorsIdHandler,
  deleteDataConnectorsIdHandler,
  patchDataConnectorsIdHandler,
  getDataConnectorsDataConnectorIdExecutionResultsHandler,
  getDataConnectorsDataConnectorIdExecutionResultsIdHandler,
  getDataConnectorsIdVersionsHandler,
  getDataConnectorsIdVersionsVersionIdHandler,
  patchDataConnectorsIdVersionsVersionIdHandler,
} from '../routes'

export const dataConnectorsHandler = new Hono()
  .get(
    '/data_connectors',
    getDataConnectorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data_connectors',
    postDataConnectorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data_connectors/:id',
    getDataConnectorsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data_connectors/:id',
    deleteDataConnectorsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/data_connectors/:id',
    patchDataConnectorsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data_connectors/:data_connector_id/execution_results',
    getDataConnectorsDataConnectorIdExecutionResultsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/data_connectors/:data_connector_id/execution_results/:id',
    getDataConnectorsDataConnectorIdExecutionResultsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data_connectors/:id/versions',
    getDataConnectorsIdVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data_connectors/:id/versions/:version_id',
    getDataConnectorsIdVersionsVersionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/data_connectors/:id/versions/:version_id',
    patchDataConnectorsIdVersionsVersionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
