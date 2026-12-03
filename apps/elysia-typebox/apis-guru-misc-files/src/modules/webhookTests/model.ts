import { t, type UnwrapSchema } from 'elysia'

export const WebhookTestsModel = {
  PostWebhookTestsBody: t.Form({
    action: t.Optional(t.String({ example: 'test', description: 'action for test body' })),
    body: t.Optional(
      t.Form(
        {},
        { example: { 'test-param': 'testvalue' }, description: 'Additional body parameters.' },
      ),
    ),
    encoding: t.Optional(
      t.String({
        example: 'RAW',
        description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
      }),
    ),
    file_as_body: t.Optional(
      t.BooleanString({ description: 'Send the file data as the request body?' }),
    ),
    file_form_field: t.Optional(
      t.String({
        example: 'upload_file_data',
        description: 'Send the file data as a named parameter in the request POST body',
      }),
    ),
    headers: t.Optional(
      t.Form(
        {},
        { example: { 'x-test-header': 'testvalue' }, description: 'Additional request headers.' },
      ),
    ),
    method: t.Optional(t.String({ example: 'GET', description: 'HTTP method(GET or POST).' })),
    raw_body: t.Optional(t.String({ example: 'test body', description: 'raw body text' })),
    url: t.String({
      example: 'https://www.site.com/...',
      description: 'URL for testing the webhook.',
    }),
  }),
} as const

export type WebhookTestsModel = {
  [k in keyof typeof WebhookTestsModel]: UnwrapSchema<(typeof WebhookTestsModel)[k]>
}
