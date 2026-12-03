import { Hono } from 'hono'
import { getCollectionIdHandler, getCollectionIdMetaHandler } from '../routes'

export const collectionHandler = new Hono()
  .get(
    '/collection/:id',
    getCollectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collection/:id/meta',
    getCollectionIdMetaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
