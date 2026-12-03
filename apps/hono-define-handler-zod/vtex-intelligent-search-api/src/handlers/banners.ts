import { Hono } from 'hono'
import { getBannersFacetsHandler } from '../routes'

export const bannersHandler = new Hono().get(
  '/banners/:facets',
  getBannersFacetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
