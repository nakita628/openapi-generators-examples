import { Hono } from 'hono'
import { postListGroupResourcesHandler } from '../routes'

export const listGroupResourcesHandler = new Hono().post(
  '/list-group-resources',
  postListGroupResourcesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
