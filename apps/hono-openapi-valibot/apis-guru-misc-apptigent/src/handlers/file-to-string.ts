import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'form',
    v.object({ file: v.pipe(v.file(), v.description('Source file (10MB limit)')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
