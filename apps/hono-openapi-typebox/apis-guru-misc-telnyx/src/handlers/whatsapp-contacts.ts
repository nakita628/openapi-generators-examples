import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CheckContactRequestBodySchema,
  CheckContactResponseResponse,
  GenericErrorResponseResponse,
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

export const whatsappContactsHandler = new Hono().post(
  '/whatsapp_contacts',
  describeRoute({
    deprecated: false,
    description:
      "Verify that a phone number belongs to a valid WhatsApp account. You must ensure that the status is valid before you can message a user, and you'll get their WhatsApp ID to use for messaging.",
    operationId: 'checkContact',
    responses: { '200': CheckContactResponseResponse, default: GenericErrorResponseResponse },
    summary: 'Check Contact',
    tags: ['WhatsApp Contacts'],
  }),
  validator('json', toStandardSchemaV1(CheckContactRequestBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
