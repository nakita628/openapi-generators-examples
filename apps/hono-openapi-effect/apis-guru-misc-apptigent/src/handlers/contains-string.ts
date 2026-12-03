import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputStringContainsSchema, OutputStringSchema } from '../components'

export const containsStringHandler = new Hono().post(
  '/ContainsString',
  describeRoute({
    description: 'Determine if a string contains another string',
    operationId: 'ContainsString',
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
    summary: 'Text - Contains string',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputStringContainsSchema)),
  (c) => { throw new Error('Not implemented') },
)
