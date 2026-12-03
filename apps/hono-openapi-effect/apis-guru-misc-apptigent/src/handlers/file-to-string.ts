import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OutputStringSchema } from '../components'

export const fileToStringHandler = new Hono().post(
  '/FileToString',
  describeRoute({
    description: 'Convert a file to a Base64 string',
    operationId: 'FileToString',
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
    summary: 'Files - File to string',
    tags: ['Files'],
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.instanceOf(File).annotate({ description: 'Source file (10MB limit)' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
