import { Hono } from 'hono'
import {
  getOrganizationsOrganizationUuidCategoriesV2Handler,
  postOrganizationsOrganizationUuidCategoriesV2Handler,
  deleteOrganizationsOrganizationUuidCategoriesV2CategoryUuidHandler,
  patchOrganizationsOrganizationUuidCategoriesV2CategoryUuidHandler,
  getOrganizationsOrganizationUuidDiscountsHandler,
  postOrganizationsOrganizationUuidDiscountsHandler,
  getOrganizationsOrganizationUuidDiscountsDiscountUuidHandler,
  putOrganizationsOrganizationUuidDiscountsDiscountUuidHandler,
  deleteOrganizationsOrganizationUuidDiscountsDiscountUuidHandler,
  getOrganizationsOrganizationUuidImagesHandler,
  getOrganizationsOrganizationUuidImportStatusHandler,
  getOrganizationsOrganizationUuidImportStatusImportUuidHandler,
  postOrganizationsOrganizationUuidImportV2Handler,
  getOrganizationsOrganizationUuidLibraryHandler,
  getOrganizationsOrganizationUuidProductsHandler,
  postOrganizationsOrganizationUuidProductsHandler,
  deleteOrganizationsOrganizationUuidProductsHandler,
  postOrganizationsOrganizationUuidProductsOnlineSlugHandler,
  getOrganizationsOrganizationUuidProductsOptionsHandler,
  getOrganizationsOrganizationUuidProductsV2Handler,
  getOrganizationsOrganizationUuidProductsV2CountHandler,
  putOrganizationsOrganizationUuidProductsV2ProductUuidHandler,
  getOrganizationsOrganizationUuidProductsProductUuidHandler,
  deleteOrganizationsOrganizationUuidProductsProductUuidHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:organizationUuid/categories/v2',
    getOrganizationsOrganizationUuidCategoriesV2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationUuid/categories/v2',
    postOrganizationsOrganizationUuidCategoriesV2Handler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    deleteOrganizationsOrganizationUuidCategoriesV2CategoryUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:organizationUuid/categories/v2/:categoryUuid',
    patchOrganizationsOrganizationUuidCategoriesV2CategoryUuidHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organizationUuid/discounts',
    getOrganizationsOrganizationUuidDiscountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationUuid/discounts',
    postOrganizationsOrganizationUuidDiscountsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    getOrganizationsOrganizationUuidDiscountsDiscountUuidHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    putOrganizationsOrganizationUuidDiscountsDiscountUuidHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organizations/:organizationUuid/discounts/:discountUuid',
    deleteOrganizationsOrganizationUuidDiscountsDiscountUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationUuid/images',
    getOrganizationsOrganizationUuidImagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationUuid/import/status',
    getOrganizationsOrganizationUuidImportStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationUuid/import/status/:importUuid',
    getOrganizationsOrganizationUuidImportStatusImportUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationUuid/import/v2',
    postOrganizationsOrganizationUuidImportV2Handler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationUuid/library',
    getOrganizationsOrganizationUuidLibraryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationUuid/products',
    getOrganizationsOrganizationUuidProductsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationUuid/products',
    postOrganizationsOrganizationUuidProductsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organizationUuid/products',
    deleteOrganizationsOrganizationUuidProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationUuid/products/online/slug',
    postOrganizationsOrganizationUuidProductsOnlineSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationUuid/products/options',
    getOrganizationsOrganizationUuidProductsOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationUuid/products/v2',
    getOrganizationsOrganizationUuidProductsV2Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationUuid/products/v2/count',
    getOrganizationsOrganizationUuidProductsV2CountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organizationUuid/products/v2/:productUuid',
    putOrganizationsOrganizationUuidProductsV2ProductUuidHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organizations/:organizationUuid/products/:productUuid',
    getOrganizationsOrganizationUuidProductsProductUuidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organizationUuid/products/:productUuid',
    deleteOrganizationsOrganizationUuidProductsProductUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
