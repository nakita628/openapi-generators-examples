import { Hono } from 'hono'
import {
  getResourceCollectionsResourceCollectionTypeHandler,
  putResourceCollectionsHandler,
} from '../routes'

export const resourceCollectionsHandler = new Hono()
  .get(
    '/resource-collections/:ResourceCollectionType',
    getResourceCollectionsResourceCollectionTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/resource-collections',
    putResourceCollectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
