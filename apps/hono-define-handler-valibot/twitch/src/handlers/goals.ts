import { Hono } from 'hono'
import { getGoalsHandler } from '../routes'

export const goalsHandler = new Hono().get(
  '/goals',
  getGoalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
