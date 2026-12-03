import { Hono } from 'hono'
import {
  getConnectorsHandler,
  putConnectorsHandler,
  postConnectorsHandler,
  getConnectorsIdConnectorHandler,
  putConnectorsIdConnectorHandler,
  getConnectorsIdConnectorLogosHandler,
  putConnectorsIdConnectorLogosHandler,
  postConnectorsIdConnectorLogosHandler,
  getConnectorsIdConnectorLogosMainHandler,
  getConnectorsIdConnectorLogosThumbnailHandler,
  putConnectorsIdConnectorLogosIdLogoHandler,
  deleteConnectorsIdConnectorLogosIdLogoHandler,
  getConnectorsIdConnectorSourcesHandler,
  putConnectorsIdConnectorSourcesHandler,
  getConnectorsIdConnectorSourcesIdConnectorSourceFieldsHandler,
  getConnectorsIdConnectorSourcesIdSourceHandler,
  putConnectorsIdConnectorSourcesIdSourceHandler,
} from '../routes'

export const connectorsHandler = new Hono()
  .get(
    '/connectors',
    getConnectorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connectors',
    putConnectorsHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connectors',
    postConnectorsHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connectors/:id_connector',
    getConnectorsIdConnectorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connectors/:id_connector',
    putConnectorsIdConnectorHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connectors/:id_connector/logos',
    getConnectorsIdConnectorLogosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connectors/:id_connector/logos',
    putConnectorsIdConnectorLogosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connectors/:id_connector/logos',
    postConnectorsIdConnectorLogosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connectors/:id_connector/logos/main',
    getConnectorsIdConnectorLogosMainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connectors/:id_connector/logos/thumbnail',
    getConnectorsIdConnectorLogosThumbnailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connectors/:id_connector/logos/:id_logo',
    putConnectorsIdConnectorLogosIdLogoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/connectors/:id_connector/logos/:id_logo',
    deleteConnectorsIdConnectorLogosIdLogoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connectors/:id_connector/sources',
    getConnectorsIdConnectorSourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connectors/:id_connector/sources',
    putConnectorsIdConnectorSourcesHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connectors/:id_connector/sources/:id_connector_source/fields',
    getConnectorsIdConnectorSourcesIdConnectorSourceFieldsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/connectors/:id_connector/sources/:id_source',
    getConnectorsIdConnectorSourcesIdSourceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connectors/:id_connector/sources/:id_source',
    putConnectorsIdConnectorSourcesIdSourceHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
