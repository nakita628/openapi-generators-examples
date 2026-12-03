import { Hono } from 'hono'
import { postListConnectorEntitiesHandler } from '../routes'

export const listConnectorEntitiesHandler = new Hono().post(
  '/list-connector-entities',
  postListConnectorEntitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
