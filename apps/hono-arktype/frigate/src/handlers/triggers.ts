import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const triggersHandler = new Hono().get(
  '/triggers/status/:camera_name',
  sValidator('param', type({ camera_name: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
