import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  QuotaSpecSchema,
  BadRequestResponseResponse,
  CreateQuotaSpecResponseResponse,
  DeleteNamespaceResponseResponse,
  ForbiddenResponseResponse,
  GetQuotaSpecResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostQuotaSpecResponseResponse,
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

export const quotaHandler = new Hono()
  .post(
    '/quota',
    describeRoute({
      operationId: 'CreateQuotaSpec',
      responses: {
        '200': CreateQuotaSpecResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          idempotency_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(QuotaSpecSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quota/:specName',
    describeRoute({
      operationId: 'GetQuotaSpec',
      responses: {
        '200': GetQuotaSpecResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ specName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          wait: Type.Optional(Type.String()),
          stale: Type.Optional(Type.String()),
          prefix: Type.Optional(Type.String()),
          per_page: Type.Optional(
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
          next_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          index: Type.Optional(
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
          'x-nomad-token': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quota/:specName',
    describeRoute({
      operationId: 'PostQuotaSpec',
      responses: {
        '200': PostQuotaSpecResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ specName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          idempotency_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(QuotaSpecSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quota/:specName',
    describeRoute({
      operationId: 'DeleteQuotaSpec',
      responses: {
        '200': DeleteNamespaceResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ specName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.Optional(Type.String()),
          namespace: Type.Optional(Type.String()),
          idempotency_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
