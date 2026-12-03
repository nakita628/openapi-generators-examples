import { Hono } from 'hono'
import { postScheduleAccountUpdaterHandler } from '../routes'

export const scheduleAccountUpdaterHandler = new Hono().post(
  '/scheduleAccountUpdater',
  postScheduleAccountUpdaterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
