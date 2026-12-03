import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ListStoredPaymentMethodsResponseSchema,
  StoredPaymentMethodRequestSchema,
  StoredPaymentMethodResourceSchema,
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

export const storedPaymentMethodsHandler = new Hono()
  .get(
    '/storedPaymentMethods',
    describeRoute({
      tags: ['Recurring'],
      summary: 'Get tokens for stored payment details',
      description:
        "Lists the tokens for stored payment details for the shopper identified in the path, if there are any available. The token ID can be used with payment requests for the shopper's payment. A summary of the stored details is included.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details",
      operationId: 'get-storedPaymentMethods',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListStoredPaymentMethodsResponseSchema)),
              examples: {
                success: { $ref: '#/components/examples/get-storedPaymentMethods-success-200' },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          shopperReference: Type.Optional(Type.String()),
          merchantAccount: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storedPaymentMethods',
    describeRoute({
      tags: ['Recurring'],
      summary: 'Create a token to store payment details',
      description:
        "Creates a token to store the shopper's payment details. This token can be used for the shopper's future payments.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details",
      operationId: 'post-storedPaymentMethods',
      responses: {
        '201': {
          description:
            'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StoredPaymentMethodResourceSchema)),
              examples: {
                'encrypted-card-details': {
                  $ref: '#/components/examples/post-storedPaymentMethods-encrypted-card-details-201',
                },
                'unencrypted-card-details': {
                  $ref: '#/components/examples/post-storedPaymentMethods-unencrypted-card-details-201',
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(StoredPaymentMethodRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storedPaymentMethods/:storedPaymentMethodId',
    describeRoute({
      tags: ['Recurring'],
      summary: 'Delete a token for stored payment details',
      description:
        'Deletes the token identified in the path. The token can no longer be used with payment requests.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details',
      operationId: 'delete-storedPaymentMethods-storedPaymentMethodId',
      responses: {
        '204': {
          description:
            'No Content - look at the actual response code for the status of the request. ',
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ storedPaymentMethodId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ shopperReference: Type.String(), merchantAccount: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
