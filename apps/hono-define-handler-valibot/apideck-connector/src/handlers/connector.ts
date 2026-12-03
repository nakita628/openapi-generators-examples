import { Hono } from 'hono'
import {
  getConnectorApisHandler,
  getConnectorApisIdHandler,
  getConnectorApisIdResourcesResourceIdHandler,
  getConnectorApisIdResourcesResourceIdCoverageHandler,
  getConnectorConnectorsHandler,
  getConnectorConnectorsIdHandler,
  getConnectorConnectorsIdDocsDocIdHandler,
  getConnectorConnectorsIdResourcesResourceIdHandler,
} from '../routes'

export const connectorHandler = new Hono()
  .get(
    '/connector/apis',
    getConnectorApisHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connector/apis/:id',
    getConnectorApisIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connector/apis/:id/resources/:resource_id',
    getConnectorApisIdResourcesResourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connector/apis/:id/resources/:resource_id/coverage',
    getConnectorApisIdResourcesResourceIdCoverageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connector/connectors',
    getConnectorConnectorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connector/connectors/:id',
    getConnectorConnectorsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connector/connectors/:id/docs/:doc_id',
    getConnectorConnectorsIdDocsDocIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connector/connectors/:id/resources/:resource_id',
    getConnectorConnectorsIdResourcesResourceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
