import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      action: z
        .string()
        .meta({ description: 'action for test body', examples: ['test'] })
        .exactOptional(),
      body: z
        .object({})
        .meta({
          description: 'Additional body parameters.',
          examples: [{ 'test-param': 'testvalue' }],
        })
        .exactOptional(),
      encoding: z
        .string()
        .meta({
          description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
          examples: ['RAW'],
        })
        .exactOptional(),
      file_as_body: z
        .stringbool()
        .meta({ description: 'Send the file data as the request body?' })
        .exactOptional(),
      file_form_field: z
        .string()
        .meta({
          description: 'Send the file data as a named parameter in the request POST body',
          examples: ['upload_file_data'],
        })
        .exactOptional(),
      headers: z
        .object({})
        .meta({
          description: 'Additional request headers.',
          examples: [{ 'x-test-header': 'testvalue' }],
        })
        .exactOptional(),
      method: z
        .string()
        .meta({ description: 'HTTP method(GET or POST).', examples: ['GET'] })
        .exactOptional(),
      raw_body: z
        .string()
        .meta({ description: 'raw body text', examples: ['test body'] })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description: 'URL for testing the webhook.',
          examples: ['https://www.site.com/...'],
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
