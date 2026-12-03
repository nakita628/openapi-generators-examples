import { Hono } from 'hono'
import { getCollectionsHandler, getCollectionsCollectionSlugHandler } from '../routes'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    getCollectionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_slug',
    getCollectionsCollectionSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
