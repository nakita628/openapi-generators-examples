import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ schema_version: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
