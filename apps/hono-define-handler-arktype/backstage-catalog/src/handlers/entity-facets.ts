import { Hono } from 'hono'
import { getEntityFacetsHandler, postEntityFacetsHandler } from '../routes'

export const entityFacetsHandler = new Hono()
  .get(
    '/entity-facets',
    getEntityFacetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/entity-facets',
    postEntityFacetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
