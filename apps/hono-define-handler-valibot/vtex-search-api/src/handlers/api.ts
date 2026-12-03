import { Hono } from 'hono'
import {
  getApiCatalogSystemPubFacetsCategoryCategoryIdHandler,
  getApiCatalogSystemPubFacetsSearchTermHandler,
  getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdHandler,
  getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdHandler,
  getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdHandler,
  getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdHandler,
  getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdHandler,
  getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdHandler,
  getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdHandler,
  getApiCatalogSystemPubProductsOffersProductIdHandler,
  getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdHandler,
  getApiCatalogSystemPubProductsSearchHandler,
  getApiCatalogSystemPubProductsSearchProductTextLinkPHandler,
  getApiCatalogSystemPubProductsSearchSearchHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/catalog_system/pub/facets/category/:categoryId',
    getApiCatalogSystemPubFacetsCategoryCategoryIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pub/facets/search/:term',
    getApiCatalogSystemPubFacetsSearchTermHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/accessories/:productId',
    getApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/showtogether/:productId',
    getApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/similars/:productId',
    getApiCatalogSystemPubProductsCrosssellingSimilarsProductIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/suggestions/:productId',
    getApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whoboughtalsobought/:productId',
    getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whosawalsobought/:productId',
    getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whosawalsosaw/:productId',
    getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pub/products/offers/:productId',
    getApiCatalogSystemPubProductsOffersProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pub/products/offers/:productId/sku/:skuId',
    getApiCatalogSystemPubProductsOffersProductIdSkuSkuIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog_system/pub/products/search',
    getApiCatalogSystemPubProductsSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pub/products/search/:product-text-link/p',
    getApiCatalogSystemPubProductsSearchProductTextLinkPHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog_system/pub/products/search/:search',
    getApiCatalogSystemPubProductsSearchSearchHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
