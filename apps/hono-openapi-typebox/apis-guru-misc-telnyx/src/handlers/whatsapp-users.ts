import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UpdateUserRequestSchema,
  GenericErrorResponseResponse,
  WhatsAppUserResponseResponse,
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

export const whatsappUsersHandler = new Hono()
  .get(
    '/whatsapp_users/:whatsapp_user_id',
    describeRoute({
      deprecated: false,
      description: 'Retrieve WhatsApp user information.',
      operationId: 'getUser',
      responses: { '200': WhatsAppUserResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Get User',
      tags: ['WhatsApp Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ whatsapp_user_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/whatsapp_users/:whatsapp_user_id',
    describeRoute({
      description: 'Update webhook URL used for a given WhatsApp user.',
      operationId: 'updateWhatsAppWebhook',
      responses: {
        '204': { description: 'Request successful, empty response body.' },
        default: GenericErrorResponseResponse,
      },
      summary: 'Update WhatsApp User',
      tags: ['WhatsApp Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ whatsapp_user_id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
