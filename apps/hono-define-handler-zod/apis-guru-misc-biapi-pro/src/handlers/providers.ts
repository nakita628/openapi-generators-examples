import { Hono } from 'hono'
import {
  getProvidersHandler,
  getProvidersIdConnectorConnectionsHandler,
  getProvidersIdConnectorLogosHandler,
  getProvidersIdConnectorLogosMainHandler,
  getProvidersIdConnectorLogosThumbnailHandler,
  getProvidersIdConnectorSourcesHandler,
  getProvidersIdConnectorSourcesIdConnectorSourceFieldsHandler,
  getProvidersIdConnectorSourcesIdSourceHandler,
  getProvidersIdProviderHandler,
} from '../routes'

export const providersHandler = new Hono()
  .get(
    '/providers',
    getProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:id_connector/connections',
    getProvidersIdConnectorConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:id_connector/logos',
    getProvidersIdConnectorLogosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:id_connector/logos/main',
    getProvidersIdConnectorLogosMainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:id_connector/logos/thumbnail',
    getProvidersIdConnectorLogosThumbnailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:id_connector/sources',
    getProvidersIdConnectorSourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:id_connector/sources/:id_connector_source/fields',
    getProvidersIdConnectorSourcesIdConnectorSourceFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:id_connector/sources/:id_source',
    getProvidersIdConnectorSourcesIdSourceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:id_provider',
    getProvidersIdProviderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
