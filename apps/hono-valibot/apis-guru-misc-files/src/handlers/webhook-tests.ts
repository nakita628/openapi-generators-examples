import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhookTestsHandler = new Hono().post(
  '/webhook_tests',
  sValidator(
    'form',
    v.object({
      action: v.optional(
        v.pipe(
          v.string(),
          v.description('action for test body'),
          v.metadata({ examples: ['test'] }),
        ),
      ),
      body: v.optional(
        v.pipe(
          v.object({}),
          v.description('Additional body parameters.'),
          v.metadata({ examples: [{ 'test-param': 'testvalue' }] }),
        ),
      ),
      encoding: v.optional(
        v.pipe(
          v.string(),
          v.description('HTTP encoding method.  Can be JSON, XML, or RAW (form data).'),
          v.metadata({ examples: ['RAW'] }),
        ),
      ),
      file_as_body: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Send the file data as the request body?'),
        ),
      ),
      file_form_field: v.optional(
        v.pipe(
          v.string(),
          v.description('Send the file data as a named parameter in the request POST body'),
          v.metadata({ examples: ['upload_file_data'] }),
        ),
      ),
      headers: v.optional(
        v.pipe(
          v.object({}),
          v.description('Additional request headers.'),
          v.metadata({ examples: [{ 'x-test-header': 'testvalue' }] }),
        ),
      ),
      method: v.optional(
        v.pipe(
          v.string(),
          v.description('HTTP method(GET or POST).'),
          v.metadata({ examples: ['GET'] }),
        ),
      ),
      raw_body: v.optional(
        v.pipe(v.string(), v.description('raw body text'), v.metadata({ examples: ['test body'] })),
      ),
      url: v.pipe(
        v.string(),
        v.description('URL for testing the webhook.'),
        v.metadata({ examples: ['https://www.site.com/...'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
