import { Hono } from 'hono'
import { postListResourcesHandler } from '../routes'

export const listResourcesHandler = new Hono().post(
  '/ListResources',
  postListResourcesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
