import { Hono } from 'hono'
import { postStatistics1CountsHandler } from '../routes'

export const statisticsHandler = new Hono().post(
  '/statistics/1/counts',
  postStatistics1CountsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
