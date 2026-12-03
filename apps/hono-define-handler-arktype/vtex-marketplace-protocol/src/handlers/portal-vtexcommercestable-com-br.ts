import { Hono } from 'hono'
import {
  postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdHandler,
  postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterHandler,
} from '../routes'

export const portalVtexcommercestableComBrHandler = new Hono()
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/categories/marketplace/:id',
    postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/connector/register',
    postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
