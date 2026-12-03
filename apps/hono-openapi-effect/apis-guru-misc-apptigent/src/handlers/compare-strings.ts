import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputStringComparisonSchema, OutputStringSchema } from '../components'

export const compareStringsHandler = new Hono().post(
  '/CompareStrings',
  describeRoute({
    description: 'Perform a comparison of two strings',
    operationId: 'CompareStrings',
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
    summary: 'Text - Compare strings',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputStringComparisonSchema)),
  (c) => { throw new Error('Not implemented') },
)
