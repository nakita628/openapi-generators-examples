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

export const svgconvertHandler = new Hono().post(
  '/svgconvert',
  describeRoute({
    operationId: 'svgconvert',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  blob_name: Type.Optional(Type.String()),
                  blob_url: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'Url of svg file',
      },
      '400': { description: 'Bad Request.' },
      '415': { description: 'Invalid file type' },
    },
    summary: 'converts pptx file to svg image',
  }),
  validator('form', toStandardSchemaV1(Type.Object({ file: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
