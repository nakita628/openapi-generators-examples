import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const v1Handler = new Hono().get(
  '/v1/email/free',
  describeRoute({
    description:
      'The Free Email Checker API does validation on a single email address and returns if it is from a free email provider in either JSON or XML format.',
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              '0': {
                value:
                  '{"email_address":"","is_free":"","credits_available":"","error_code":"","error_message":""}',
              },
            },
            schema: resolver(v.string()),
          },
        },
        description: 'free email checker response',
      },
    },
  }),
  validator(
    'query',
    v.object({
      format: v.optional(v.picklist(['json', 'xml'])),
      email: v.string(),
      key: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
