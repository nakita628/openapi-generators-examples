import { Hono } from 'hono'
import { getTeamAccessLogsHandler } from '../routes'

export const teamAccessLogsHandler = new Hono().get(
  '/team.accessLogs',
  getTeamAccessLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
