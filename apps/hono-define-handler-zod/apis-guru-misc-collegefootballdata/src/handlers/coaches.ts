import { Hono } from 'hono'
import { getCoachesHandler } from '../routes'

export const coachesHandler = new Hono().get(
  '/coaches',
  getCoachesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
