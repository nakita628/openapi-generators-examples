import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const outlineSchemaHandler = new Hono().get(
  '/outline-schema/:schema_version/story-outline.json',
  tbValidator('param', Type.Object({ schema_version: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
