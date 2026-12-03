import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const triggersHandler = new Hono().get(
  '/triggers/status/:camera_name',
  sValidator('param', v.object({ camera_name: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
