import { Hono } from 'hono'
import { postListEntitiesHandler } from '../routes'

export const listEntitiesHandler = new Hono().post(
  '/ListEntities',
  postListEntitiesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
