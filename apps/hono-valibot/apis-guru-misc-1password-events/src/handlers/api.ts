import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CursorSchema, ResetCursorSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/auth/introspect', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/itemusages',
    sValidator('json', v.union([CursorSchema, ResetCursorSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/signinattempts',
    sValidator('json', v.union([CursorSchema, ResetCursorSchema])),
    (c) => { throw new Error('Not implemented') },
  )
