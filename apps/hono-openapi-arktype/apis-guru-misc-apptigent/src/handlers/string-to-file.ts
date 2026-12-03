import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { InputStringToFileSchema, OutputStringSchema } from '../components'

export const stringToFileHandler = new Hono().post(
  '/StringToFile',
  describeRoute({
    description: 'Convert text string to file',
    operationId: 'StringToFile',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type('File')) },
          'application/xml': { schema: resolver(type('File')) },
          'text/css': { schema: resolver(type('File')) },
          'text/csv': { schema: resolver(type('File')) },
          'text/html': { schema: resolver(type('File')) },
          'text/javascript': { schema: resolver(type('File')) },
          'text/plain': { schema: resolver(type('File')) },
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
