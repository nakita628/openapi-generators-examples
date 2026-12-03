import { Hono } from 'hono'
import {
  getEcosystemsEcosystemIdHandler,
  getEcosystemsEcosystemIdCategoriesHandler,
  getEcosystemsEcosystemIdCategoriesIdHandler,
  getEcosystemsEcosystemIdCategoriesIdListingsHandler,
  getEcosystemsEcosystemIdCollectionsHandler,
  getEcosystemsEcosystemIdCollectionsIdHandler,
  getEcosystemsEcosystemIdCollectionsIdListingsHandler,
  getEcosystemsEcosystemIdListingsHandler,
  getEcosystemsEcosystemIdListingsIdHandler,
  getEcosystemsEcosystemIdProductsHandler,
  getEcosystemsEcosystemIdProductsIdHandler,
  getEcosystemsEcosystemIdProductsIdListingsHandler,
} from '../routes'

export const ecosystemsHandler = new Hono()
  .get(
    '/ecosystems/:ecosystem_id',
    getEcosystemsEcosystemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecosystems/:ecosystem_id/categories',
    getEcosystemsEcosystemIdCategoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecosystems/:ecosystem_id/categories/:id',
    getEcosystemsEcosystemIdCategoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecosystems/:ecosystem_id/categories/:id/listings',
    getEcosystemsEcosystemIdCategoriesIdListingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecosystems/:ecosystem_id/collections',
    getEcosystemsEcosystemIdCollectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecosystems/:ecosystem_id/collections/:id',
    getEcosystemsEcosystemIdCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecosystems/:ecosystem_id/collections/:id/listings',
    getEcosystemsEcosystemIdCollectionsIdListingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecosystems/:ecosystem_id/listings',
    getEcosystemsEcosystemIdListingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecosystems/:ecosystem_id/listings/:id',
    getEcosystemsEcosystemIdListingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecosystems/:ecosystem_id/products',
    getEcosystemsEcosystemIdProductsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecosystems/:ecosystem_id/products/:id',
    getEcosystemsEcosystemIdProductsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecosystems/:ecosystem_id/products/:id/listings',
    getEcosystemsEcosystemIdProductsIdListingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
