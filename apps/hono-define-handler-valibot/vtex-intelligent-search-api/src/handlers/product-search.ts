import { Hono } from 'hono'
import { getProductSearchFacetsHandler } from '../routes'

export const productSearchHandler = new Hono().get(
  '/product_search/:facets',
  getProductSearchFacetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
