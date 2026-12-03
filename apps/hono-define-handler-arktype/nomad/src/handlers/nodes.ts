import { Hono } from 'hono'
import { getNodesHandler } from '../routes'

export const nodesHandler = new Hono().get(
  '/nodes',
  getNodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
