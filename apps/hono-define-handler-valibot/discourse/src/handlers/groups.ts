import { Hono } from 'hono'
import {
  getGroupsNameJsonHandler,
  putGroupsIdJsonHandler,
  getGroupsByIdIdJsonHandler,
  getGroupsNameMembersJsonHandler,
  putGroupsIdMembersJsonHandler,
  deleteGroupsIdMembersJsonHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups/:name.json',
    getGroupsNameJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:id.json',
    putGroupsIdJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/by-id/:id.json',
    getGroupsByIdIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:name/members.json',
    getGroupsNameMembersJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:id/members.json',
    putGroupsIdMembersJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:id/members.json',
    deleteGroupsIdMembersJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
