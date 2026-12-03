import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const webhookTestsHandler = new Hono().post(
  '/webhook_tests',
  sValidator(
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
