import { Hono } from 'hono'
import {
  getEdgeStacksHandler,
  getEdgeStacksIdHandler,
  putEdgeStacksIdHandler,
  deleteEdgeStacksIdHandler,
  getEdgeStacksIdFileHandler,
  putEdgeStacksIdStatusHandler,
  postEdgeStacksCreateFileHandler,
  postEdgeStacksCreateRepositoryHandler,
  postEdgeStacksCreateStringHandler,
} from '../routes'

export const edgeStacksHandler = new Hono()
  .get(
    '/edge_stacks',
    getEdgeStacksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge_stacks/:id',
    getEdgeStacksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/edge_stacks/:id',
    putEdgeStacksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/edge_stacks/:id',
    deleteEdgeStacksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge_stacks/:id/file',
    getEdgeStacksIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/edge_stacks/:id/status',
    putEdgeStacksIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/edge_stacks/create/file',
    postEdgeStacksCreateFileHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/edge_stacks/create/repository',
    postEdgeStacksCreateRepositoryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/edge_stacks/create/string',
    postEdgeStacksCreateStringHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
