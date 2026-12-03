import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CursorSchema, ResetCursorSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/auth/introspect', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/itemusages',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Union([CursorSchema, ResetCursorSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/signinattempts',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Union([CursorSchema, ResetCursorSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
