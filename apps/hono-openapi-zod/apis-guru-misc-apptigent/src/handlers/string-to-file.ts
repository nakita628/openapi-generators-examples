import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { InputStringToFileSchema, OutputStringSchema } from '../components'

export const stringToFileHandler = new Hono().post(
  '/StringToFile',
  describeRoute({
    description: 'Convert text string to file',
    operationId: 'StringToFile',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(z.file()) },
          'application/xml': { schema: resolver(z.file()) },
          'text/css': { schema: resolver(z.file()) },
          'text/csv': { schema: resolver(z.file()) },
          'text/html': { schema: resolver(z.file()) },
          'text/javascript': { schema: resolver(z.file()) },
          'text/plain': { schema: resolver(z.file()) },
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
