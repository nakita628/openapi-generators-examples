import { Hono } from 'hono'
import { getScoreboardHandler } from '../routes'

export const scoreboardHandler = new Hono().get(
  '/scoreboard',
  getScoreboardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
