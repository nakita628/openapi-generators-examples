import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { WebhookTestEntitySchema } from '../components'

export const webhookTestsHandler = new Hono().post(
  '/webhook_tests',
  describeRoute({
    description: 'Create Webhook Test',
    operationId: 'PostWebhookTests',
    responses: {
      '201': {
        content: { 'application/json': { schema: resolver(WebhookTestEntitySchema) } },
        description: 'The WebhookTests object.',
        'x-ms-summary': 'The WebhookTests object.',
      },
      '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
      '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
      '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
      '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
      '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
      '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
      '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
      '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
      '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
      '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
    },
    summary: 'Create Webhook Test',
    tags: ['webhook_tests'],
  }),
  validator(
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
