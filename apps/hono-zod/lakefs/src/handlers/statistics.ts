import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { StatsEventsListSchema } from '../components'

export const statisticsHandler = new Hono().post(
  '/statistics',
  sValidator('json', StatsEventsListSchema),
  (c) => { throw new Error('Not implemented') },
)
