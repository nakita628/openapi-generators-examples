import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const outlineSchemaHandler = new Hono().get(
  '/outline-schema/:schema_version/story-outline.json',
  sValidator('param', z.object({ schema_version: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
