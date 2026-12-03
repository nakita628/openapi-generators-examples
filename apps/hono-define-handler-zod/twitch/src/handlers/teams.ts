import { Hono } from 'hono'
import { getTeamsChannelHandler, getTeamsHandler } from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams/channel',
    getTeamsChannelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams',
    getTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
