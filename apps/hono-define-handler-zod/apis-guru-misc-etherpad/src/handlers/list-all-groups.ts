import { Hono } from 'hono'
import { getListAllGroupsHandler, postListAllGroupsHandler } from '../routes'

export const listAllGroupsHandler = new Hono()
  .get(
    '/listAllGroups',
    getListAllGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listAllGroups',
    postListAllGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
