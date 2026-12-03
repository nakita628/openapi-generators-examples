import { Hono } from 'hono'
import {
  getAgentsAgentsIndexHandler,
  postAgentsAgentsIndexHandler,
  getAgentsAgentsIdIndexHandler,
  putAgentsAgentsIdIndexHandler,
  deleteAgentsAgentsIdIndexHandler,
  patchAgentsAgentsIdIndexHandler,
} from '../routes'

export const agentsHandler = new Hono()
  .get(
    '/agents/agents/',
    getAgentsAgentsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agents/agents/',
    postAgentsAgentsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agents/agents/:id/',
    getAgentsAgentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/agents/agents/:id/',
    putAgentsAgentsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/agents/agents/:id/',
    deleteAgentsAgentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/agents/agents/:id/',
    patchAgentsAgentsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
