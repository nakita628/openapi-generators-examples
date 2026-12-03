import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WebhookTestEntitySchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const webhookTestsHandler = new Hono().post(
  '/webhook_tests',
  describeRoute({
    description: 'Create Webhook Test',
    operationId: 'PostWebhookTests',
    responses: {
      '201': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(WebhookTestEntitySchema)) },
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
    toStandardSchemaV1(
      Type.Object({
        action: Type.Optional(
          Type.String({ description: 'action for test body', examples: ['test'] }),
        ),
        body: Type.Optional(
          Type.Object(
            {},
            {
              description: 'Additional body parameters.',
              examples: [{ 'test-param': 'testvalue' }],
            },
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
  ),
  (c) => { throw new Error('Not implemented') },
)
