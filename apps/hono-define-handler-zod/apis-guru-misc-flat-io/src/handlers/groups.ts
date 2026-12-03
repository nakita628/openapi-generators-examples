import { Hono } from 'hono'
import {
  getGroupsGroupHandler,
  getGroupsGroupScoresHandler,
  getGroupsGroupUsersHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups/:group',
    getGroupsGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group/scores',
    getGroupsGroupScoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group/users',
    getGroupsGroupUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
