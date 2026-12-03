import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputStringSchema, OutputStringSchema } from '../components'

export const encodeStringHandler = new Hono().post(
  '/EncodeString',
  describeRoute({
    description: 'Encode a string using Base64 encoding',
    operationId: 'EncodeString',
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
    summary: 'Text - Encode string',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
