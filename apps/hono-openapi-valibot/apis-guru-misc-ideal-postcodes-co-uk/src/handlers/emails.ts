import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.object({ api_key: ApiKeyParamSchema, query: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
