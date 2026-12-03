import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateWhatsAppMessageRequestSchema,
  MarkMessageAsReadRequestBodySchema,
  GenericErrorResponseResponse,
  WhatsAppMessageResponseResponse,
} from '../components'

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

export const whatsappMessagesHandler = new Hono()
  .post(
    '/whatsapp_messages',
    describeRoute({
      deprecated: false,
      description: 'Send text messages, media/documents, and message templates to your customers.',
      operationId: 'sendMessage',
      responses: { '200': WhatsAppMessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send Message',
      tags: ['WhatsApp Messages'],
    }),
    validator('json', toStandardSchemaV1(CreateWhatsAppMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whatsapp_messages/:message_id',
    describeRoute({
      deprecated: false,
      description: 'Mark a message as read.',
      operationId: 'markMessageAsRead',
      responses: {
        '204': { description: 'Request successful, empty response body.' },
        default: GenericErrorResponseResponse,
      },
      summary: 'Mark Message As Read',
      tags: ['WhatsApp Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ message_id: Type.String() }))),
    validator('json', toStandardSchemaV1(MarkMessageAsReadRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
