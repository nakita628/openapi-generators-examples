import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SandboxUserCompanySchema,
  SandboxUserCompanyCreateSchema,
  GenericErrorResponse,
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

export const sandboxUserCompanyHandler = new Hono().post(
  '/sandbox-user-company',
  describeRoute({
    tags: ['sandbox-user-company'],
    summary: '',
    operationId: 'CREATE_SandboxUserCompany',
    description: 'Used to create a sandbox userCompany.',
    responses: {
      '200': {
        description: 'Used to create a sandbox userCompany.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SandboxUserCompanyCreateSchema)),
          },
        },
        headers: {
          'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
          'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
          'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
        },
      },
      '400': GenericErrorResponse,
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(SandboxUserCompanySchema)),
  (c) => { throw new Error('Not implemented') },
)
