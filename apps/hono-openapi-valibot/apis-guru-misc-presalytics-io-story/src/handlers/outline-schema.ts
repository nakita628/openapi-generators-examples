import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BadrequestResponse } from '../components'

export const outlineSchemaHandler = new Hono().get(
  '/outline-schema/:schema_version/story-outline.json',
  describeRoute({
    description: 'Json Schema for validating Story Outline objects',
    operationId: 'story_outline_schema',
    responses: { '200': { description: 'Success' }, '400': BadrequestResponse },
    summary: 'Story Outline Schema',
    tags: ['Schemas'],
  }),
  validator('param', v.object({ schema_version: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
