import { Hono } from 'hono'
import { postListConnectorsHandler } from '../routes'

export const listConnectorsHandler = new Hono().post(
  '/list-connectors',
  postListConnectorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
