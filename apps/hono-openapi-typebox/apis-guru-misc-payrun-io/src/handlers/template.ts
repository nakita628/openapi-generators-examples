import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema } from '../components'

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

export const templateHandler = new Hono().get(
  '/Template/:DtoDataType',
  describeRoute({
    description: 'Returns a template instance of the specified data type',
    operationId: 'GetTemplateModel',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'The data type template',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
        description: 'Bad Request',
      },
      '401': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
        description: 'Unauthorized',
      },
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
        description: 'Not Found',
      },
      '500': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
        description: 'Internal Server Error',
      },
    },
    summary: 'Get the object template',
    tags: ['Templates'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ DtoDataType: Type.String() }))),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
