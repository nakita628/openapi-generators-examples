import { Hono } from 'hono'
import {
  getRecruitingGroupsHandler,
  getRecruitingPlayersHandler,
  getRecruitingTeamsHandler,
} from '../routes'

export const recruitingHandler = new Hono()
  .get(
    '/recruiting/groups',
    getRecruitingGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recruiting/players',
    getRecruitingPlayersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recruiting/teams',
    getRecruitingTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
