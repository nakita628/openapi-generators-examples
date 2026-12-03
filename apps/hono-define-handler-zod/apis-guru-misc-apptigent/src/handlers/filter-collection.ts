import { Hono } from 'hono'
import { postFilterCollectionHandler } from '../routes'

export const filterCollectionHandler = new Hono().post(
  '/FilterCollection',
  postFilterCollectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
