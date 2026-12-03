import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiKeyParamSchema,
  BadRequestResponseSchema,
  PhoneNumberResponseSchema,
} from '../components'

export const phoneNumbersHandler = new Hono().get(
  '/phone_numbers',
  describeRoute({
    description: 'Query for and validate phone numbers.\n',
    operationId: 'PhoneNumberValidation',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PhoneNumberResponseSchema) } },
        description: 'Success',
      },
      '400': {
        content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
        description: 'Bad Request',
      },
    },
    summary: 'Phone Number Validation',
    tags: ['Phone Numbers'],
  }),
  validator('query', v.object({ api_key: ApiKeyParamSchema, query: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
