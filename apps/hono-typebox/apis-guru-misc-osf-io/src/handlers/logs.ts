import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const logsHandler = new Hono().get(
  '/logs/:log_id/',
  tbValidator('param', Type.Object({ log_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
