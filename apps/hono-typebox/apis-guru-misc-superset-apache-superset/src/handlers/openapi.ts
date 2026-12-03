import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const openapiHandler = new Hono().get(
  '/openapi/:version/_openapi',
  tbValidator('param', Type.Object({ version: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
