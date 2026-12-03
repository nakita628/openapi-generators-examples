import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OutputStringSchema } from '../components'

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

export const convertImageHandler = new Hono().post(
  '/ConvertImage',
  describeRoute({
    description: 'Convert an image from one format to another',
    operationId: 'ConvertImage',
    responses: {
      '200': {
        content: {
          'image/bmp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'image/gif': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'image/bmp': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
          'image/gif': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
          'image/jpeg': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
          'image/png': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Files - Convert Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        file: Type.String({ description: 'Source image file' }),
        format: Type.Optional(
          Type.Union(
            [
              Type.Literal('PNG'),
              Type.Literal('JPG'),
              Type.Literal('GIF'),
              Type.Literal('BMP'),
              Type.Literal('TIF'),
            ],
            { description: 'Output file format', default: 'PNG' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
