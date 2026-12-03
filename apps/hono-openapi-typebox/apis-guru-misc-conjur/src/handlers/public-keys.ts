import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountNameSchema,
  KindSchema,
  ResourceIDSchema,
  BadRequestResponse,
  InternalServerErrorResponse,
  ResourceNotFoundResponse,
  UnprocessableEntityResponse,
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

export const publicKeysHandler = new Hono().get(
  '/public_keys/:account/:kind/:identifier',
  describeRoute({
    description:
      'Shows all public keys for a resource as newline delimited string for compatibility with the authorized_keys SSH format.\nReturns an empty string if the resource does not exist, to prevent attackers from determining whether a resource exists.\n',
    operationId: 'showPublicKeys',
    responses: {
      '200': {
        content: {
          'text/plain': {
            example:
              'ssh-rsa AAAAB3Nzabc2 admin@alice.com\n\nssh-rsa AAAAB3Nza3nx alice@example.com\n',
            schema: resolver(toStandardSchemaV1(Type.String())),
          },
        },
        description:
          'Public keys for a resource as newline delimited string for compatibility with the authorized_keys SSH format. Empty string if the resource does not exist',
      },
      '400': BadRequestResponse,
      '404': ResourceNotFoundResponse,
      '422': UnprocessableEntityResponse,
      '500': InternalServerErrorResponse,
    },
    summary: 'Shows all public keys for a resource.',
    tags: ['public keys'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
