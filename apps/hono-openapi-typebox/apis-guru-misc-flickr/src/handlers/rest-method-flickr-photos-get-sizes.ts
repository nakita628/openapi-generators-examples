import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SizeSchema, StatSchema } from '../components'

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

export const restMethodFlickrPhotosGetSizesHandler = new Hono().get(
  '/rest?method=flickr.photos.getSizes',
  describeRoute({
    description: 'Returns photo sizes',
    operationId: 'getPhotoSizesByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  sizes: Type.Optional(
                    Type.Object({
                      canblog: Type.Optional(Type.Number()),
                      candownload: Type.Optional(Type.Number()),
                      canprint: Type.Optional(Type.Number()),
                      sizes: Type.Optional(Type.Array(SizeSchema)),
                    }),
                  ),
                  stat: Type.Optional(StatSchema),
                }),
              ),
            ),
          },
        },
        description: 'Photo sizes',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ api_key: Type.String(), photo_id: Type.String({ pattern: '^[0-9]+$' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
