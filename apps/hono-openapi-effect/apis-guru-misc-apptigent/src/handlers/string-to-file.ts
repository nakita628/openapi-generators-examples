import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputStringToFileSchema, OutputStringSchema } from '../components'

export const stringToFileHandler = new Hono().post(
  '/StringToFile',
  describeRoute({
    description: 'Convert text string to file',
    operationId: 'StringToFile',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
          'application/xml': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
          'text/css': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          'text/csv': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          'text/javascript': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
          'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
          'text/css': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
          'text/csv': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
          'text/html': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
          'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
          'text/plain': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Text - String to File',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputStringToFileSchema)),
  (c) => { throw new Error('Not implemented') },
)
