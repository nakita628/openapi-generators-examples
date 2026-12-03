import { Hono } from 'hono'
import { getTeamTeamnameHandler } from '../routes'

export const teamHandler = new Hono().get(
  '/team/:teamname',
  getTeamTeamnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
