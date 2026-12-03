import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

export const fileToStringHandler = new Hono().post(
  '/FileToString',
  describeRoute({
    description: 'Convert a file to a Base64 string',
    operationId: 'FileToString',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Files - File to string',
    tags: ['Files'],
  }),
  validator('form', z.object({ file: z.file().meta({ description: 'Source file (10MB limit)' }) })),
  (c) => { throw new Error('Not implemented') },
)
