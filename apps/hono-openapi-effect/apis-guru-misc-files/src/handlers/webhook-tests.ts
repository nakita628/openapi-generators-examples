import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { WebhookTestEntitySchema } from '../components'

export const webhookTestsHandler = new Hono().post(
  '/webhook_tests',
  describeRoute({
    description: 'Create Webhook Test',
    operationId: 'PostWebhookTests',
    responses: {
      '201': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WebhookTestEntitySchema)),
          },
        },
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        action: Schema.optionalKey(
          Schema.String.annotate({
            description: 'action for test body',
            jsonSchemaExamples: ['test'],
          }),
        ),
        body: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Additional body parameters.',
            jsonSchemaExamples: [{ 'test-param': 'testvalue' }],
          }),
        ),
        encoding: Schema.optionalKey(
          Schema.String.annotate({
            description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
            jsonSchemaExamples: ['RAW'],
          }),
        ),
        file_as_body: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Send the file data as the request body?' }),
        ),
        file_form_field: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Send the file data as a named parameter in the request POST body',
            jsonSchemaExamples: ['upload_file_data'],
          }),
        ),
        headers: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Additional request headers.',
            jsonSchemaExamples: [{ 'x-test-header': 'testvalue' }],
          }),
        ),
        method: Schema.optionalKey(
          Schema.String.annotate({
            description: 'HTTP method(GET or POST).',
            jsonSchemaExamples: ['GET'],
          }),
        ),
        raw_body: Schema.optionalKey(
          Schema.String.annotate({
            description: 'raw body text',
            jsonSchemaExamples: ['test body'],
          }),
        ),
        url: Schema.String.annotate({
          description: 'URL for testing the webhook.',
          jsonSchemaExamples: ['https://www.site.com/...'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
