import { Hono } from 'hono'
import { postTeamsActivitiesHandler } from '../routes'

export const teamsHandler = new Hono().post(
  '/teams/activities',
  postTeamsActivitiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
