import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InputStringToFileSchema, OutputStringSchema } from '../components'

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

export const stringToFileHandler = new Hono().post(
  '/StringToFile',
  describeRoute({
    description: 'Convert text string to file',
    operationId: 'StringToFile',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'text/css': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'text/javascript': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
          'text/css': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
          'text/csv': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
          'text/html': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
          'text/javascript': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
          'text/plain': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Text - String to File',
    tags: ['Text'],
  }),
  validator('json', toStandardSchemaV1(InputStringToFileSchema)),
  (c) => { throw new Error('Not implemented') },
)
