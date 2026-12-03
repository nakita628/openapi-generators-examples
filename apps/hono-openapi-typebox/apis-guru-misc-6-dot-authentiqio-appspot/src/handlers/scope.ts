import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const scopeHandler = new Hono()
  .post(
    '/scope',
    describeRoute({
      description:
        'scope verification request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'sign_request',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    job: Type.Optional(Type.String({ description: '20-character ID' })),
                    status: Type.Optional(Type.String({ description: 'waiting' })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful response',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Too Many Requests on same address / number `rate-limit`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'post'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          test: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scope/:job',
    describeRoute({
      description: 'get the status / current content of a verification job',
      operationId: 'sign_retrieve',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    exp: Type.Optional(Type.Integer()),
                    field: Type.Optional(Type.String()),
                    sub: Type.Optional(
                      Type.String({ description: 'base64safe encoded public signing key' }),
                    ),
                  }),
                ),
              ),
            },
            'application/jwt': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    exp: Type.Optional(Type.Integer()),
                    field: Type.Optional(Type.String()),
                    sub: Type.Optional(
                      Type.String({ description: 'base64safe encoded public signing key' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful response (JWT)',
        },
        '204': { description: 'Confirmed, waiting for signing' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/jwt': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Job not found `unknown-job`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'get'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scope/:job',
    describeRoute({
      description:
        'authority updates a JWT with its signature\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      operationId: 'sign_update',
      responses: {
        '200': {
          content: {
            'application/jwt': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    jwt: Type.Optional(Type.String({ description: 'result is JWT or JSON??' })),
                    status: Type.Optional(Type.String({ description: 'ready' })),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully updated',
        },
        '404': {
          content: { 'application/jwt': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Job not found `unknown-job`',
        },
        '409': {
          content: { 'application/jwt': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Job not confirmed yet `confirm-first`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'put'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scope/:job',
    describeRoute({
      description: 'this is a scope confirmation',
      operationId: 'sign_confirm',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: Type.Optional(Type.String({ description: 'confirmed' })) }),
                ),
              ),
            },
          },
          description: 'Successfully confirmed',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Confirmation error `auth-error`',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Job not found `unknown-job`',
        },
        '405': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'JWT POSTed to scope `not-supported`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'post'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scope/:job',
    describeRoute({
      description: 'delete a verification job',
      operationId: 'sign_delete',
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
          description: 'Successfully deleted',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Job not found `unknown-job`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'delete'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/scope/:job',
    describeRoute({
      description: 'HEAD to get the status of a verification job',
      operationId: 'sign_retrieve_head',
      responses: {
        '200': { description: 'Confirmed and signed' },
        '204': { description: 'Confirmed, waiting for signing' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Job not found `unknown-job`',
        },
        default: ErrorResponseResponse,
      },
      tags: ['scope', 'head'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ job: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
