import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const openapiTypeHandler = new Hono().get(
  '/openapi.:type',
  tbValidator('param', Type.Object({ type: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
