import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CursorSchema, ResetCursorSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/auth/introspect', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/itemusages',
    sValidator('json', type(CursorSchema).or(ResetCursorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/signinattempts',
    sValidator('json', type(CursorSchema).or(ResetCursorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
