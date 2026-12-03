import { Hono } from 'hono'
import { postReplaceValuesInCollectionHandler } from '../routes'

export const replaceValuesInCollectionHandler = new Hono().post(
  '/ReplaceValuesInCollection',
  postReplaceValuesInCollectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
