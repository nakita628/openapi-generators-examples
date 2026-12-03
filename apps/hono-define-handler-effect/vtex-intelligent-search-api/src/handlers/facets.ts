import { Hono } from 'hono'
import { getFacetsFacetsHandler } from '../routes'

export const facetsHandler = new Hono().get(
  '/facets/:facets',
  getFacetsFacetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
