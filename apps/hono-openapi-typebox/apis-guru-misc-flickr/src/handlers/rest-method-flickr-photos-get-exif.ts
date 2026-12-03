import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { StatSchema } from '../components'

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

export const restMethodFlickrPhotosGetExifHandler = new Hono().get(
  '/rest?method=flickr.photos.getExif',
  describeRoute({
    description:
      'Retrieves a list of EXIF/TIFF/GPS tags for a given photo. The calling user must have permission to view the photo.',
    operationId: 'getPhotoExifByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  photo: Type.Optional(
                    Type.Object({
                      camera: Type.Optional(Type.String()),
                      exif: Type.Optional(
                        Type.Array(
                          Type.Object({
                            label: Type.Optional(Type.String()),
                            raw: Type.Optional(
                              Type.Object({ _content: Type.Optional(Type.String()) }),
                            ),
                            tag: Type.Optional(Type.String()),
                            tagspace: Type.Optional(Type.String()),
                            tagspaceid: Type.Optional(Type.String()),
                          }),
                        ),
                      ),
                      farm: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      secret: Type.Optional(Type.String()),
                      server: Type.Optional(Type.String()),
                    }),
                  ),
                  stat: Type.Optional(StatSchema),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        api_key: Type.String(),
        photo_id: Type.String({ pattern: '^[0-9]+$' }),
        secret: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
