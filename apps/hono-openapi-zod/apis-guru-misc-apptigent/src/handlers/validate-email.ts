import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z
      .object({ source: z.string().meta({ description: 'String variable or text value' }) })
      .meta({ examples: [{ source: 'some user @ bademail-com' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
