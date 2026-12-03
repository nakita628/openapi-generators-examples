import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const schedulesHandler = new Hono().post(
  '/schedules/preview',
  sValidator(
    'json',
    v.object({ schedule: v.string(), timezone: v.string(), cron_version: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
