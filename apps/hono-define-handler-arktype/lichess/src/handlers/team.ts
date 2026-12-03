import { Hono } from 'hono'
import {
  postTeamTeamIdJoinHandler,
  postTeamTeamIdQuitHandler,
  getTeamUpdatesHandler,
  getTeamUpdatesTeamIdHandler,
  postTeamTeamIdPmAllHandler,
} from '../routes'

export const teamHandler = new Hono()
  .post(
    '/team/:teamId/join',
    postTeamTeamIdJoinHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/team/:teamId/quit',
    postTeamTeamIdQuitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/updates',
    getTeamUpdatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/updates/:teamId',
    getTeamUpdatesTeamIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/team/:teamId/pm-all',
    postTeamTeamIdPmAllHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
