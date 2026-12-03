import { Hono } from 'hono'
import {
  getEdgeGroupsHandler,
  postEdgeGroupsHandler,
  getEdgeGroupsIdHandler,
  putEdgeGroupsIdHandler,
  deleteEdgeGroupsIdHandler,
} from '../routes'

export const edgeGroupsHandler = new Hono()
  .get(
    '/edge_groups',
    getEdgeGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/edge_groups',
    postEdgeGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/edge_groups/:id',
    getEdgeGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/edge_groups/:id',
    putEdgeGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/edge_groups/:id',
    deleteEdgeGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
