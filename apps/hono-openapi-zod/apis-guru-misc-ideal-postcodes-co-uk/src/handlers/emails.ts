import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ApiKeyParamSchema, BadRequestResponseSchema, EmailResponseSchema } from '../components'

export const emailsHandler = new Hono().get(
  '/emails',
  describeRoute({
    description: 'Query for and validate email addresses.\n',
    operationId: 'EmailValidation',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(EmailResponseSchema) } },
        description: 'Success',
      },
      '400': {
        content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
        description: 'Bad Request',
      },
    },
    summary: 'Email Validation',
    tags: ['Emails'],
  }),
  validator('query', z.object({ api_key: ApiKeyParamSchema, query: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
