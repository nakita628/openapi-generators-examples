import { Hono } from 'hono'
import {
  getSreAgentMemoriesHandler,
  putSreAgentMemoriesIdHandler,
  deleteSreAgentMemoriesIdHandler,
} from '../routes'

export const sreAgentHandler = new Hono()
  .get(
    '/sre_agent/memories',
    getSreAgentMemoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sre_agent/memories/:id',
    putSreAgentMemoriesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sre_agent/memories/:id',
    deleteSreAgentMemoriesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
