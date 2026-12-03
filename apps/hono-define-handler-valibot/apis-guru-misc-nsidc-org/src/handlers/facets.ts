import { Hono } from 'hono'
import { getFacetsHandler } from '../routes'

export const facetsHandler = new Hono().get(
  '/Facets',
  getFacetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
