import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webhookTestsHandler = new Hono().post(
  '/webhook_tests',
  sValidator(
    'form',
    type({
      'action?': type('string').describe('action for test body'),
      'body?': type({}).describe('Additional body parameters.'),
      'encoding?': type('string').describe(
        'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
      ),
      'file_as_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Send the file data as the request body?'),
      'file_form_field?': type('string').describe(
        'Send the file data as a named parameter in the request POST body',
      ),
      'headers?': type({}).describe('Additional request headers.'),
      'method?': type('string').describe('HTTP method(GET or POST).'),
      'raw_body?': type('string').describe('raw body text'),
      url: type('string').describe('URL for testing the webhook.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
