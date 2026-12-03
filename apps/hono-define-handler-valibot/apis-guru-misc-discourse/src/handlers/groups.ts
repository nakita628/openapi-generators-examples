import { Hono } from 'hono'
import {
  getGroupsIdJsonHandler,
  putGroupsIdJsonHandler,
  getGroupsIdMembersJsonHandler,
  putGroupsIdMembersJsonHandler,
  deleteGroupsIdMembersJsonHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups/:id.json',
    getGroupsIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:id.json',
    putGroupsIdJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:id/members.json',
    getGroupsIdMembersJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:id/members.json',
    putGroupsIdMembersJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:id/members.json',
    deleteGroupsIdMembersJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
