import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ScheduleAccountUpdaterRequestSchema } from '../components'

export const scheduleAccountUpdaterHandler = new Hono().post(
  '/scheduleAccountUpdater',
  sValidator('json', Schema.toStandardSchemaV1(ScheduleAccountUpdaterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
