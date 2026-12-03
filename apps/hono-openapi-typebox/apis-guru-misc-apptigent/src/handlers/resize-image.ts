import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const resizeImageHandler = new Hono().post(
  '/ResizeImage',
  describeRoute({
    description: 'Resize an image',
    operationId: 'ResizeImage',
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
    summary: 'Files - Resize Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        algorithm: Type.Optional(
          Type.Union(
            [
              Type.Literal('Bicubic (default)'),
              Type.Literal('Bilinear'),
              Type.Literal('Cubic (Box)'),
              Type.Literal('Cubic (Catmull-Rom)'),
              Type.Literal('Cubic (Hermite)'),
              Type.Literal('Cubic (Spline)'),
              Type.Literal('Nearest Neighbor'),
              Type.Literal('Sinc (Lanczos2)'),
              Type.Literal('Sinc (Lanczos3)'),
              Type.Literal('Sinc (Lanczos5)'),
              Type.Literal('Sinc (Lanczos8)'),
              Type.Literal('Robidoux'),
              Type.Literal('Robidoux Sharp'),
            ],
            {
              description: 'Optimize output quality of the target image',
              default: 'Bicubic (default)',
            },
          ),
        ),
        file: Type.String({ description: 'Source image file' }),
        height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        units: Type.Optional(
          Type.Union([Type.Literal('Pixels'), Type.Literal('Percent')], {
            description: 'Image adjustment units',
            default: 'Pixels',
          }),
        ),
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
