import { Hono } from 'hono'
import {
  getGroupsNameHandler,
  putGroupsNameHandler,
  deleteGroupsNameHandler,
  getGroupsHandler,
  postGroupsHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups/:name',
    getGroupsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:name',
    putGroupsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:name',
    deleteGroupsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups',
    getGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups',
    postGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
