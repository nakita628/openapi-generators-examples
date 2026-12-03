import { Hono } from 'hono'
import { getGraphEdgesFromIdHandler, getGraphNodeIdHandler } from '../routes'

export const graphHandler = new Hono()
  .get(
    '/graph/edges/from/:id',
    getGraphEdgesFromIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/graph/node/:id',
    getGraphNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
