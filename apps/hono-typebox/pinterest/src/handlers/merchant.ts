import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const merchantHandler = new Hono().get(
  '/merchant/:merchant_id/status',
  tbValidator('param', Type.Object({ merchant_id: Type.String({ pattern: '^\\d+$' }) })),
  (c) => { throw new Error('Not implemented') },
)
