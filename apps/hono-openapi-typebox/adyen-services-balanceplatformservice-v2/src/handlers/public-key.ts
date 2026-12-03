import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PublicKeyResponseSchema, RestServiceErrorSchema } from '../components'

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

export const publicKeyHandler = new Hono().get(
  '/publicKey',
  describeRoute({
    tags: ['Manage card PIN'],
    summary: 'Get an RSA public key',
    description:
      'Get an [RSA](https://en.wikipedia.org/wiki/RSA_(cryptosystem)) public key to encrypt or decrypt card data.\n\n You need the RSA public key to generate the `encryptedKey` required to:\n- [Change a PIN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/pins/change).\n- [Reveal a PIN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/pins/reveal).\n- [Reveal a PAN](https://docs.adyen.com/api-explorer/balanceplatform/2/post/paymentInstruments/reveal).',
    operationId: 'get-publicKey',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PublicKeyResponseSchema)),
            examples: { success: { $ref: '#/components/examples/get-publicKey-success-200' } },
          },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-401' } },
          },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-422' } },
          },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-500' } },
          },
        },
      },
    },
    security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ purpose: Type.Optional(Type.String()), format: Type.Optional(Type.String()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
