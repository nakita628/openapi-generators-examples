import { Hono } from 'hono'
import {
  getGroupsHandler,
  postGroupsHandler,
  putGroupsIdHandler,
  deleteGroupsIdHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    getGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups',
    postGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:id',
    putGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:id',
    deleteGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
