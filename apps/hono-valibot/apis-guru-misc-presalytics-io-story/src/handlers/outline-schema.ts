import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const outlineSchemaHandler = new Hono().get(
  '/outline-schema/:schema_version/story-outline.json',
  sValidator('param', v.object({ schema_version: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
