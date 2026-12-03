import { Hono } from 'hono'
import {
  getEntitiesHandler,
  getEntitiesByUidUidHandler,
  deleteEntitiesByUidUidHandler,
  getEntitiesByNameKindNamespaceNameHandler,
  getEntitiesByNameKindNamespaceNameAncestryHandler,
  postEntitiesByRefsHandler,
  getEntitiesByQueryHandler,
  postEntitiesByQueryHandler,
} from '../routes'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    getEntitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/by-uid/:uid',
    getEntitiesByUidUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/entities/by-uid/:uid',
    deleteEntitiesByUidUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/by-name/:kind/:namespace/:name',
    getEntitiesByNameKindNamespaceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/by-name/:kind/:namespace/:name/ancestry',
    getEntitiesByNameKindNamespaceNameAncestryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/entities/by-refs',
    postEntitiesByRefsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/by-query',
    getEntitiesByQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/entities/by-query',
    postEntitiesByQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
