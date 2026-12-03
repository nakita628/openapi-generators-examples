import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dailyUsageHandler = new Hono().get(
  '/dailyUsage/:date',
  tbValidator(
    'param',
    Type.Object({ date: Type.String({ format: 'date', minLength: 10, maxLength: 10 }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
