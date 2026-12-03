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

export const cropImageHandler = new Hono().post(
  '/CropImage',
  describeRoute({
    description: 'Crop an image',
    operationId: 'CropImage',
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
    summary: 'Files - Crop Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        Height: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        Width: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        file: Type.String({ description: 'Source image file' }),
        position: Type.Optional(
          Type.Union(
            [
              Type.Literal('TopLeft'),
              Type.Literal('TopCenter'),
              Type.Literal('TopRight'),
              Type.Literal('MiddleLeft'),
              Type.Literal('MiddleCenter'),
              Type.Literal('MiddleRight'),
              Type.Literal('BottomLeft'),
              Type.Literal('BottomCenter'),
              Type.Literal('BottomRight'),
            ],
            {
              description: 'Crop start position (use negative values to reverse crop area)',
              default: 'TopLeft',
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
