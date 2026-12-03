import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputTranslateStringSchema, OutputStringSchema } from '../components'

export const translateStringHandler = new Hono().post(
  '/TranslateString',
  describeRoute({
    description: 'Translate a string into a different language',
    operationId: 'TranslateString',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Text - Translate string',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputTranslateStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
