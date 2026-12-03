import { Hono } from 'hono'
import { getDbNodesHandler } from '../routes'

export const dbHandler = new Hono().get(
  '/db/nodes',
  getDbNodesHandler(async (c) => { throw new Error('Not implemented') }),
)
