import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OutputStringSchema } from '../components'

export const urlDecodeHandler = new Hono().post(
  '/URLDecode',
  describeRoute({
    description: 'Decode an encoded URL',
    operationId: 'UrlDecode',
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
    summary: 'Text - Decode URL',
    tags: ['Text'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        source: Schema.String.annotate({ description: 'Encoded string variable or text value' }),
      }).annotate({ jsonSchemaExamples: [{ source: 'The%20brown%20cow' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
