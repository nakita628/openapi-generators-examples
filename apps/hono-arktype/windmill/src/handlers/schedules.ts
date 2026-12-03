import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const schedulesHandler = new Hono().post(
  '/schedules/preview',
  sValidator('json', type({ schedule: 'string', timezone: 'string', 'cron_version?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
