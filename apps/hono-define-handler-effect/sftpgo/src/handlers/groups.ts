import { Hono } from 'hono'
import {
  getGroupsHandler,
  postGroupsHandler,
  getGroupsNameHandler,
  putGroupsNameHandler,
  deleteGroupsNameHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    getGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups',
    postGroupsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:name',
    getGroupsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:name',
    putGroupsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:name',
    deleteGroupsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
