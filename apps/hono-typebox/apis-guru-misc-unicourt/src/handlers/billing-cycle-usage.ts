import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const billingCycleUsageHandler = new Hono().get(
  '/billingCycleUsage/:billingCycle',
  tbValidator(
    'param',
    Type.Object({ billingCycle: Type.String({ format: 'date', minLength: 22, maxLength: 22 }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
