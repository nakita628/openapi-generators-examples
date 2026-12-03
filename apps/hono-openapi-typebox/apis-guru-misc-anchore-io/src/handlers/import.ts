import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AnchoreImageListSchema, ApiErrorResponseSchema } from '../components'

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

export const importHandler = new Hono().post(
  '/import/images',
  describeRoute({
    operationId: 'import_image_archive',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AnchoreImageListSchema)) },
        },
        description: 'Successfully imported image to the engine',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
        },
        description: 'Internal Error',
      },
    },
    summary:
      'Import an anchore image tar.gz archive file. This is a deprecated API replaced by the "/imports/images" route',
    tags: ['Import'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({ archive_file: Type.String({ description: 'anchore image tar archive.' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
