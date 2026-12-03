import { Hono } from 'hono'
import { getTeamProfileGetHandler } from '../routes'

export const teamProfileGetHandler = new Hono().get(
  '/team.profile.get',
  getTeamProfileGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
