import { Hono } from 'hono'
import { getTeamInfoHandler } from '../routes'

export const teamInfoHandler = new Hono().get(
  '/team.info',
  getTeamInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
