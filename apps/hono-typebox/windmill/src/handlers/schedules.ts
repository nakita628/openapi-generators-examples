import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const schedulesHandler = new Hono().post(
  '/schedules/preview',
  tbValidator(
    'json',
    Type.Object({
      schedule: Type.String(),
      timezone: Type.String(),
      cron_version: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
