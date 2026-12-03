import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ScheduleAccountUpdaterRequestSchema } from '../components'

export const scheduleAccountUpdaterHandler = new Hono().post(
  '/scheduleAccountUpdater',
  sValidator('json', ScheduleAccountUpdaterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
