import { Hono } from 'hono'
import { postGroupResourcesHandler } from '../routes'

export const groupResourcesHandler = new Hono().post(
  '/group-resources',
  postGroupResourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
