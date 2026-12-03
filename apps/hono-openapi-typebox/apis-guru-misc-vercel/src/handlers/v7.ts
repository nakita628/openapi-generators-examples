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

export const v7Handler = new Hono()
  .put(
    '/v7/certs',
    describeRoute({
      description: 'Upload a cert',
      operationId: 'uploadCert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    autoRenew: Type.Boolean(),
                    cns: Type.Array(Type.String()),
                    createdAt: Type.Number(),
                    expiresAt: Type.Number(),
                    id: Type.String(),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '402': {
          description:
            'This feature is only available for Enterprise customers.\nThis feature is optionally available for advanced use cases. Contact Sales: https://vercel.com/contact/sales',
        },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Upload a cert',
      tags: ['certs'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            ca: Type.String({ description: 'The certificate authority' }),
            cert: Type.String({ description: 'The certificate' }),
            key: Type.String({ description: 'The certificate key' }),
            skipValidation: Type.Optional(
              Type.Boolean({ description: 'Skip validation of the certificate' }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v7/certs',
    describeRoute({
      description: 'Issue a new cert',
      operationId: 'issueCert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    autoRenew: Type.Boolean(),
                    cns: Type.Array(Type.String()),
                    createdAt: Type.Number(),
                    expiresAt: Type.Number(),
                    id: Type.String(),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '429': { description: '' },
        '449': { description: '' },
        '500': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Issue a new cert',
      tags: ['certs'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          cns: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The common names the cert should be issued for',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v7/certs/:id',
    describeRoute({
      description: 'Get cert by id',
      operationId: 'getCertById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    autoRenew: Type.Boolean(),
                    cns: Type.Array(Type.String()),
                    createdAt: Type.Number(),
                    expiresAt: Type.Number(),
                    id: Type.String(),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get cert by id',
      tags: ['certs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'The cert id' }) })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v7/certs/:id',
    describeRoute({
      description: 'Remove cert',
      operationId: 'removeCert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Remove cert',
      tags: ['certs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The cert id to remove' }) }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
