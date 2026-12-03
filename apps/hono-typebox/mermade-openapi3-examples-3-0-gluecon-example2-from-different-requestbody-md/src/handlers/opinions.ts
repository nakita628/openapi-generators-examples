import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const opinionsHandler = new Hono().post(
  '/opinions',
  tbValidator('json', Type.String()),
  (c) => { throw new Error('Not implemented') },
)
