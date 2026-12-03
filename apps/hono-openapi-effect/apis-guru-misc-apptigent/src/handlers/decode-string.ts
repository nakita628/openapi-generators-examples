import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OutputStringSchema } from '../components'

export const decodeStringHandler = new Hono().post(
  '/DecodeString',
  describeRoute({
    description: 'Decode a string encoded with Base64 encoding',
    operationId: 'DecodeString',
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
    summary: 'Text - Decode string',
    tags: ['Text'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        source: Schema.String.annotate({ description: 'Encoded string variable or text value' }),
      }).annotate({ jsonSchemaExamples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
