import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputTranslateStringSchema, OutputStringSchema } from '../components'

export const translateStringHandler = new Hono().post(
  '/TranslateString',
  describeRoute({
    description: 'Translate a string into a different language',
    operationId: 'TranslateString',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Text - Translate string',
    tags: ['Text'],
  }),
  validator('json', InputTranslateStringSchema),
  (c) => { throw new Error('Not implemented') },
)
