import { Hono } from 'hono'
import {
  getBanksHandler,
  postBanksCategoriesHandler,
  postBanksCategoriesIdCategoryHandler,
  deleteBanksCategoriesIdCategoryHandler,
  getBanksIdBankHandler,
  getBanksIdConnectorConnectionsHandler,
  getBanksIdConnectorLogosHandler,
  getBanksIdConnectorLogosMainHandler,
  getBanksIdConnectorLogosThumbnailHandler,
  getBanksIdConnectorSourcesHandler,
  getBanksIdConnectorSourcesIdConnectorSourceFieldsHandler,
  getBanksIdConnectorSourcesIdSourceHandler,
} from '../routes'

export const banksHandler = new Hono()
  .get(
    '/banks',
    getBanksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/banks/categories',
    postBanksCategoriesHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/banks/categories/:id_category',
    postBanksCategoriesIdCategoryHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/banks/categories/:id_category',
    deleteBanksCategoriesIdCategoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/banks/:id_bank',
    getBanksIdBankHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/banks/:id_connector/connections',
    getBanksIdConnectorConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/banks/:id_connector/logos',
    getBanksIdConnectorLogosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/banks/:id_connector/logos/main',
    getBanksIdConnectorLogosMainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/banks/:id_connector/logos/thumbnail',
    getBanksIdConnectorLogosThumbnailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/banks/:id_connector/sources',
    getBanksIdConnectorSourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/banks/:id_connector/sources/:id_connector_source/fields',
    getBanksIdConnectorSourcesIdConnectorSourceFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/banks/:id_connector/sources/:id_source',
    getBanksIdConnectorSourcesIdSourceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
