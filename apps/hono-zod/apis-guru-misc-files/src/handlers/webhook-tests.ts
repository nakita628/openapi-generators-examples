import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhookTestsHandler = new Hono().post(
  '/webhook_tests',
  sValidator(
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
