import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AccountNameSchema, BadRequestResponse, UnauthorizedErrorResponse } from '../components'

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

export const caHandler = new Hono().post(
  '/ca/:account/:service_id/sign',
  describeRoute({
    description:
      'Gets a signed certificate from the configured Certificate Authority service.\n\nThe request must include a valid Certificate Signing Request, and a desired TTL in ISO 8601 format.\n\n*** IMPORTANT ***\nThis endpoint is part of an early implementation of support for using Conjur as a certificate\nauthority, and is currently available at the Community (or early alpha) level.\nThis endpoint is still subject to breaking changes in the future.\n',
    operationId: 'sign',
    responses: {
      '201': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ certificate: Type.Optional(Type.String()) })),
            ),
          },
          'application/x-pem-file': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
        description: 'The response body is the newly signed certificate',
      },
      '400': BadRequestResponse,
      '401': UnauthorizedErrorResponse,
      '403': {
        description:
          'Either          \n- The authenticated role is not a Host role,\n- The authenticated Host does not have `sign` privilege for the CA service, or\n- The authenticated Host ID does not match the of the CSR Common Name (CN).\n',
      },
      '404': { description: 'CA Service with the given ID does not exist' },
    },
    security: [{ conjurAuth: [] }],
    summary: 'Gets a signed certificate from the configured Certificate Authority service.',
    tags: ['certificate authority'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        account: AccountNameSchema,
        service_id: Type.String({ minLength: 1, examples: ['ca-service'] }),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
        accept: Type.Optional(Type.String({ minLength: 1, examples: ['application/x-pem-file'] })),
      }),
    ),
  ),
  validator('form', toStandardSchemaV1(Type.Object({ csr: Type.String(), ttl: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
