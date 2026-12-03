import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputRedactStringSchema, OutputStringSchema } from '../components'

export const redactStringHandler = new Hono().post(
  '/RedactString',
  describeRoute({
    description: 'Redact a strng containing sensitive content',
    operationId: 'RedactString',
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
    summary: 'Text - Redact string',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputRedactStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
