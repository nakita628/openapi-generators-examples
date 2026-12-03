import { Hono } from 'hono'
import { getCollectionCollectionIdHandler } from '../routes'

export const collectionHandler = new Hono().get(
  '/collection/:collectionId',
  getCollectionCollectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
