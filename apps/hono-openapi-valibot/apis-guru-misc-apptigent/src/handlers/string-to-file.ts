import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { InputStringToFileSchema, OutputStringSchema } from '../components'

export const stringToFileHandler = new Hono().post(
  '/StringToFile',
  describeRoute({
    description: 'Convert text string to file',
    operationId: 'StringToFile',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(v.file()) },
          'application/xml': { schema: resolver(v.file()) },
          'text/css': { schema: resolver(v.file()) },
          'text/csv': { schema: resolver(v.file()) },
          'text/html': { schema: resolver(v.file()) },
          'text/javascript': { schema: resolver(v.file()) },
          'text/plain': { schema: resolver(v.file()) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(OutputStringSchema) },
          'application/xml': { schema: resolver(OutputStringSchema) },
          'text/css': { schema: resolver(OutputStringSchema) },
          'text/csv': { schema: resolver(OutputStringSchema) },
          'text/html': { schema: resolver(OutputStringSchema) },
          'text/javascript': { schema: resolver(OutputStringSchema) },
          'text/plain': { schema: resolver(OutputStringSchema) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Text - String to File',
    tags: ['Text'],
  }),
  validator('json', InputStringToFileSchema),
  (c) => { throw new Error('Not implemented') },
)
