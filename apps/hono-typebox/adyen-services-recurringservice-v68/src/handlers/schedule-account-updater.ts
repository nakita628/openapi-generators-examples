import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ScheduleAccountUpdaterRequestSchema } from '../components'

export const scheduleAccountUpdaterHandler = new Hono().post(
  '/scheduleAccountUpdater',
  tbValidator('json', ScheduleAccountUpdaterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
