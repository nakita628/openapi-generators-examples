import { Hono } from 'hono'
import { getOutlineSchemaSchemaVersionStoryOutlineJsonHandler } from '../routes'

export const outlineSchemaHandler = new Hono().get(
  '/outline-schema/:schema_version/story-outline.json',
  getOutlineSchemaSchemaVersionStoryOutlineJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
