import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const recordActionTrailsHandler = new Hono().post(
  '/record_action_trails',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { examples: { success: { value: { success: true } } } } },
        description: 'always empty',
      },
    },
    summary: 'analytics',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
