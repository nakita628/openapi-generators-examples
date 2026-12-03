import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const resendHandler = new Hono().post(
  '/resend/webhook',
  describeRoute({
    operationId: 'email.resendWebhook',
    summary: 'Handle Resend webhook',
    tags: ['Email'],
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
      },
      '400': {
        description: '400',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'BAD_REQUEST'",
                  status: '400',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '401': {
        description: '401',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'UNAUTHORIZED'",
                  status: '401',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '403': {
        description: '403',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'FORBIDDEN'",
                  status: '403',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '404': {
        description: '404',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'NOT_FOUND'",
                  status: '404',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '500': {
        description: '500',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'INTERNAL_SERVER_ERROR'",
                  status: '500',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    type({ 'svix-id': 'string', 'svix-timestamp': 'string', 'svix-signature': 'string' }),
  ),
  validator('json', type('string')),
  (c) => { throw new Error('Not implemented') },
)
