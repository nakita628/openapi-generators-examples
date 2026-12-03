import { Hono } from 'hono'
import { postCollaborativeCatalogsHandler } from '../routes'

export const collaborativeCatalogsHandler = new Hono().post(
  '/collaborative_catalogs',
  postCollaborativeCatalogsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
