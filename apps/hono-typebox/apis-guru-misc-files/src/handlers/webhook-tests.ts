import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const webhookTestsHandler = new Hono().post(
  '/webhook_tests',
  tbValidator(
    'form',
    Type.Object({
      action: Type.Optional(
        Type.String({ description: 'action for test body', examples: ['test'] }),
      ),
      body: Type.Optional(
        Type.Object(
          {},
          { description: 'Additional body parameters.', examples: [{ 'test-param': 'testvalue' }] },
        ),
      ),
      encoding: Type.Optional(
        Type.String({
          description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
          examples: ['RAW'],
        }),
      ),
      file_as_body: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      file_form_field: Type.Optional(
        Type.String({
          description: 'Send the file data as a named parameter in the request POST body',
          examples: ['upload_file_data'],
        }),
      ),
      headers: Type.Optional(
        Type.Object(
          {},
          {
            description: 'Additional request headers.',
            examples: [{ 'x-test-header': 'testvalue' }],
          },
        ),
      ),
      method: Type.Optional(
        Type.String({ description: 'HTTP method(GET or POST).', examples: ['GET'] }),
      ),
      raw_body: Type.Optional(
        Type.String({ description: 'raw body text', examples: ['test body'] }),
      ),
      url: Type.String({
        description: 'URL for testing the webhook.',
        examples: ['https://www.site.com/...'],
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
