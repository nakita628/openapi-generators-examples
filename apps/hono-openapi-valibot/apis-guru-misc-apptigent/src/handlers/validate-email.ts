import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

export const validateEmailHandler = new Hono().post(
  '/ValidateEmail',
  describeRoute({
    description: 'Determine if an email address is valid',
    operationId: 'ValidateEmail',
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
    summary: 'Text - Validate email',
    tags: ['Text'],
  }),
  validator(
    'json',
    v.pipe(
      v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
      v.metadata({ examples: [{ source: 'some user @ bademail-com' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
