import { Hono } from 'hono'
import {
  getApiCatalogSellerPortalBrandsHandler,
  postApiCatalogSellerPortalBrandsHandler,
  getApiCatalogSellerPortalBrandsBrandIdHandler,
  putApiCatalogSellerPortalBrandsBrandIdHandler,
  getApiCatalogSellerPortalCategoryTreeHandler,
  putApiCatalogSellerPortalCategoryTreeHandler,
  postApiCatalogSellerPortalCategoryTreeCategoriesHandler,
  getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdHandler,
  postApiCatalogSellerPortalProductsHandler,
  getApiCatalogSellerPortalProductsParamHandler,
  getApiCatalogSellerPortalProductsProductIdHandler,
  putApiCatalogSellerPortalProductsProductIdHandler,
  getApiCatalogSellerPortalProductsProductIdDescriptionHandler,
  putApiCatalogSellerPortalProductsProductIdDescriptionHandler,
  getApiCatalogSellerPortalSkusSearchHandler,
  getApiCatalogSellerPortalSkusIdsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/catalog-seller-portal/brands',
    getApiCatalogSellerPortalBrandsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog-seller-portal/brands',
    postApiCatalogSellerPortalBrandsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog-seller-portal/brands/:brandId',
    getApiCatalogSellerPortalBrandsBrandIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog-seller-portal/brands/:brandId',
    putApiCatalogSellerPortalBrandsBrandIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog-seller-portal/category-tree',
    getApiCatalogSellerPortalCategoryTreeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog-seller-portal/category-tree',
    putApiCatalogSellerPortalCategoryTreeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/catalog-seller-portal/category-tree/categories',
    postApiCatalogSellerPortalCategoryTreeCategoriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog-seller-portal/category-tree/categories/:categoryId',
    getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/catalog-seller-portal/products',
    postApiCatalogSellerPortalProductsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog-seller-portal/products/:param',
    getApiCatalogSellerPortalProductsParamHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog-seller-portal/products/:productId',
    getApiCatalogSellerPortalProductsProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/catalog-seller-portal/products/:productId',
    putApiCatalogSellerPortalProductsProductIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog-seller-portal/products/:productId/description',
    getApiCatalogSellerPortalProductsProductIdDescriptionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/catalog-seller-portal/products/:productId/description',
    putApiCatalogSellerPortalProductsProductIdDescriptionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/catalog-seller-portal/skus/_search',
    getApiCatalogSellerPortalSkusSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/catalog-seller-portal/skus/ids',
    getApiCatalogSellerPortalSkusIdsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
