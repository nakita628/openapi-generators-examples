import { Hono } from 'hono'
import { getDndTeamInfoHandler } from '../routes'

export const dndTeamInfoHandler = new Hono().get(
  '/dnd.teamInfo',
  getDndTeamInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
