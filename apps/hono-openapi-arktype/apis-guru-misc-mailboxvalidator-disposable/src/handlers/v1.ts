import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v1Handler = new Hono().get(
  '/v1/email/disposable',
  describeRoute({
    description:
      'The Disposable Email Checker API does checking on a single email address and returns if it is from a disposable email provider in either JSON or XML format.',
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              '0': {
                value:
                  '{"email_address":"","is_disposable":"","credits_available":"","error_code":"","error_message":""}',
              },
            },
            schema: resolver(type('string')),
          },
        },
        description: 'disposable email checker response',
      },
    },
  }),
  validator('query', type({ 'format?': "'json' | 'xml'", email: 'string', key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
