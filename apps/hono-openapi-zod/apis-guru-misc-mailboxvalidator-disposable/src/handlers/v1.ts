import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
            schema: resolver(z.string()),
          },
        },
        description: 'disposable email checker response',
      },
    },
  }),
  validator(
    'query',
    z.object({
      format: z.enum(['json', 'xml']).exactOptional(),
      email: z.string(),
      key: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
