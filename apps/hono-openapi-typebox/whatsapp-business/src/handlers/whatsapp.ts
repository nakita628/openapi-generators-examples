import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WebhookPayloadSchema } from '../components'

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

export const whatsappHandler = new Hono().post(
  '/whatsapp/webhooks',
  describeRoute({
    summary: 'Receive incoming WhatsApp messages',
    description:
      'Endpoint for receiving webhook payloads for diverse incoming WhatsApp message types.',
    responses: { '200': { description: 'Webhook received successfully' } },
    security: [{ bearerAuth: [] }],
  }),
  validator('json', toStandardSchemaV1(WebhookPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
