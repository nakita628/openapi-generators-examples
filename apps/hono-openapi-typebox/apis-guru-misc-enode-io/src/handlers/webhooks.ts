import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const webhooksHandler = new Hono()
  .put(
    '/webhooks/firehose',
    describeRoute({
      operationId: 'putWebhooksFirehose',
      responses: { '204': { content: {}, description: 'No Content' } },
      security: [{ ClientAccessToken: [] }],
      summary: 'Update Firehose Webhook',
      tags: ['Webhooks 🧪'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          secret: Type.Optional(
            Type.String({
              description:
                'A cryptographically secure secret, generated and provided by your client',
              examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
            }),
          ),
          url: Type.Optional(
            Type.String({
              description:
                'The HTTPS url to which Enode should POST the event payload when a watched property changes',
              examples: ['https://brainpower.co/enode-webhooks/firehose'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/firehose/test',
    describeRoute({
      description: 'Trigger a test payload to be sent to your configured Firehose Webhook url.',
      operationId: 'postWebhooksFirehoseTest',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Successful',
        },
      },
      security: [{ ClientAccessToken: [] }],
      summary: 'Test Firehose Webhook',
      tags: ['Webhooks 🧪'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
