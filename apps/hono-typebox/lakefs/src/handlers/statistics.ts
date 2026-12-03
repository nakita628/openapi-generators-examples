import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { StatsEventsListSchema } from '../components'

export const statisticsHandler = new Hono().post(
  '/statistics',
  tbValidator('json', StatsEventsListSchema),
  (c) => { throw new Error('Not implemented') },
)
