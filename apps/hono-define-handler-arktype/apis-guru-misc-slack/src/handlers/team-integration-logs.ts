import { Hono } from 'hono'
import { getTeamIntegrationLogsHandler } from '../routes'

export const teamIntegrationLogsHandler = new Hono().get(
  '/team.integrationLogs',
  getTeamIntegrationLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
