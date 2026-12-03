import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, ErrorResponseResponse } from '../components'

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

export const keyHandler = new Hono()
  .post(
    '/key',
    describeRoute({
      description:
        'Register a new ID `JWT(sub, devtoken)`\n\nv5: `JWT(sub, pk, devtoken, ...)`\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'key_register',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    secret: Type.Optional(Type.String({ description: 'revoke key' })),
                    status: Type.Optional(Type.String({ description: 'registered' })),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully registered',
        },
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Key already registered `duplicate-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'post'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/key',
    describeRoute({
      description:
        'Revoke an Authentiq ID using email & phone.\n\nIf called with `email` and `phone` only, a verification code \nwill be sent by email. Do a second call adding `code` to \ncomplete the revocation.\n',
      operationId: 'key_revoke_nosecret',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.String({ description: 'pending or done' })),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully deleted',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication error `auth-error`',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unknown key `unknown-key`',
        },
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Confirm with code sent `confirm-first`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'delete'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          email: Type.String(),
          phone: Type.String(),
          code: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/key/:PK',
    describeRoute({
      description: 'Get public details of an Authentiq ID.\n',
      operationId: 'key_retrieve',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    since: Type.Optional(Type.String({ format: 'date-time' })),
                    status: Type.Optional(Type.String()),
                    sub: Type.Optional(
                      Type.String({ description: 'base64safe encoded public signing key' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully retrieved',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unknown key `unknown-key`',
        },
        '410': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Key is revoked (gone). `revoked-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'get'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PK: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/key/:PK',
    describeRoute({
      description:
        'Update Authentiq ID by replacing the object.\n\nv4: `JWT(sub,email,phone)` to bind email/phone hash; \n\nv5: POST issuer-signed email & phone scopes\nand PUT to update registration `JWT(sub, pk, devtoken, ...)`\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'key_bind',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: Type.Optional(Type.String({ description: 'confirmed' })) }),
                ),
              ),
            },
          },
          description: 'Successfully updated',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unknown key `unknown-key`',
        },
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Already bound to another key `duplicate-hash`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'put'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PK: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/key/:PK',
    describeRoute({
      description:
        'update properties of an Authentiq ID.\n(not operational in v4; use PUT for now)\n\nv5: POST issuer-signed email & phone scopes in\na self-signed JWT\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'key_update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: Type.Optional(Type.String({ description: 'confirmed' })) }),
                ),
              ),
            },
          },
          description: 'Successfully updated',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unknown key `unknown-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'post'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PK: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/key/:PK',
    describeRoute({
      description: 'Revoke an Identity (Key) with a revocation secret',
      operationId: 'key_revoke',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: Type.Optional(Type.String({ description: 'done' })) }),
                ),
              ),
            },
          },
          description: 'Successful response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Key not found / wrong code `auth-error`',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unknown key `unknown-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'delete'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PK: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ secret: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/key/:PK',
    describeRoute({
      description: 'HEAD info on Authentiq ID\n',
      responses: {
        '200': { description: 'Key exists' },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unknown key `unknown-key`',
        },
        '410': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Key is revoked `revoked-key`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['key', 'head'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PK: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
