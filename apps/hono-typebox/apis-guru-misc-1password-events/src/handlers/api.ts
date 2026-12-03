import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CursorSchema, ResetCursorSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/auth/introspect', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/itemusages',
    tbValidator('json', Type.Union([CursorSchema, ResetCursorSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/signinattempts',
    tbValidator('json', Type.Union([CursorSchema, ResetCursorSchema])),
    (c) => { throw new Error('Not implemented') },
  )
