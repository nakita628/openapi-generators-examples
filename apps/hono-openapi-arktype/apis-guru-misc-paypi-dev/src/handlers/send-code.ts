import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const sendCodeHandler = new Hono().post(
  '/sendCode',
  describeRoute({
    description:
      "This request send's a code to the given email address, which should be returned to check it is correct.",
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ 'message?': 'boolean', 'success?': 'boolean' })),
          },
        },
        description: 'Success - Email sent',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(type({ 'message?': 'boolean', 'success?': 'boolean' })),
          },
        },
        description: 'Invalid or incorrectly formatted email given',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(type({ 'message?': 'string', 'success?': 'boolean' })),
          },
        },
        description: 'Invalid API key',
      },
    },
    summary: 'Send verification code',
  }),
  validator('json', type({ 'email?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
