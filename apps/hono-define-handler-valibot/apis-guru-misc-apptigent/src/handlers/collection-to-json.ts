import { Hono } from 'hono'
import { postCollectionToJSONHandler } from '../routes'

export const collectionToJsonHandler = new Hono().post(
  '/CollectionToJSON',
  postCollectionToJSONHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
