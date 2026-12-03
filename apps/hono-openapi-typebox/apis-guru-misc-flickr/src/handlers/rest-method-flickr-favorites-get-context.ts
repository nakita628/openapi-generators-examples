import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ContextPhotoSchema, StatSchema } from '../components'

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

export const restMethodFlickrFavoritesGetContextHandler = new Hono().get(
  '/rest?method=flickr.favorites.getContext',
  describeRoute({
    description: "Returns next and previous favorites for a photo in a user's favorites",
    operationId: 'getFavoritesContextByID',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  count: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
                  nextphoto: Type.Optional(ContextPhotoSchema),
                  prevphoto: Type.Optional(ContextPhotoSchema),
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
        user_id: Type.Optional(Type.String({ pattern: '^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
