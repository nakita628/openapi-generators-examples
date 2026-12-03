import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputTrimStringSchema, OutputStringSchema } from '../components'

export const trimStringHandler = new Hono().post(
  '/TrimString',
  describeRoute({
    description: 'Trim leading or trailing whitespace from a string',
    operationId: 'TrimString',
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
    summary: 'Text - Trim string',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputTrimStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
