import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const outlineSchemaHandler = new Hono().get(
  '/outline-schema/:schema_version/story-outline.json',
  sValidator('param', type({ schema_version: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
