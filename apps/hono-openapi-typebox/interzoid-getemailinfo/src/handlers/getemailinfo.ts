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

export const getemailinfoHandler = new Hono().get(
  '/getemailinfo',
  describeRoute({
    description: 'Get email validation information and other demographics for an email address.',
    operationId: 'getemailinfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  Code: Type.Optional(Type.String()),
                  Credits: Type.Optional(Type.String()),
                  Email: Type.Optional(Type.String()),
                  Geolocation: Type.Optional(Type.String()),
                  Info: Type.Optional(Type.String()),
                  IsDisposable: Type.Optional(Type.String()),
                  IsEducational: Type.Optional(Type.String()),
                  IsGeneric: Type.Optional(Type.String()),
                  IsGovernment: Type.Optional(Type.String()),
                  IsOrganizational: Type.Optional(Type.String()),
                  IsVulgar: Type.Optional(Type.String()),
                  Response: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'Email validation and demographic information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'email address not valid' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets email validation information for an email address',
    tags: ['Email Address Information'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ license: Type.String(), email: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
