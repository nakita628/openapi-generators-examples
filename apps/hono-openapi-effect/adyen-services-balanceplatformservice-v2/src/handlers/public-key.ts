import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PublicKeyResponseSchema, RestServiceErrorSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(PublicKeyResponseSchema)),
            examples: { success: { $ref: '#/components/examples/get-publicKey-success-200' } },
          },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-401' } },
          },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-422' } },
          },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-500' } },
          },
        },
      },
    },
    security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        purpose: Schema.optionalKey(Schema.String),
        format: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
