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

export const rotateImageHandler = new Hono().post(
  '/RotateImage',
  describeRoute({
    description: 'Rotate an image by specified number of degrees',
    operationId: 'RotateImage',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'OK',
      },
      '400': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) } },
        description: 'ERROR',
      },
    },
    summary: 'Files - Rotate Image',
    tags: ['Files'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        degrees: Type.String({ description: 'Number of degrees' }),
        file: Type.String({ description: 'Source image file' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
