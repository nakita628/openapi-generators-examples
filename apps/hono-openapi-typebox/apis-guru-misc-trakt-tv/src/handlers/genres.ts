import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const genresHandler = new Hono().get(
  '/genres/:type',
  describeRoute({
    description: 'Get a list of all genres, including names and slugs.',
    operationId: 'Get genres',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: [
                  { name: 'Action', slug: 'action' },
                  { name: 'Adventure', slug: 'adventure' },
                  { name: 'Animation', slug: 'animation' },
                  { name: 'Anime', slug: 'anime' },
                  { name: 'Comedy', slug: 'comedy' },
                  { name: 'Crime', slug: 'crime' },
                  { name: 'Disaster', slug: 'disaster' },
                  { name: 'Documentary', slug: 'documentary' },
                  { name: 'donghua', slug: 'Donghua' },
                  { name: 'Drama', slug: 'drama' },
                  { name: 'Eastern', slug: 'eastern' },
                  { name: 'Family', slug: 'family' },
                  { name: 'Fan Film', slug: 'fan-film' },
                  { name: 'Fantasy', slug: 'fantasy' },
                  { name: 'Film Noir', slug: 'film-noir' },
                  { name: 'History', slug: 'history' },
                  { name: 'Holiday', slug: 'holiday' },
                  { name: 'Horror', slug: 'horror' },
                  { name: 'Indie', slug: 'indie' },
                  { name: 'Music', slug: 'music' },
                  { name: 'Musical', slug: 'musical' },
                  { name: 'Mystery', slug: 'mystery' },
                  { name: 'None', slug: 'none' },
                  { name: 'Road', slug: 'road' },
                  { name: 'Romance', slug: 'romance' },
                  { name: 'Science Fiction', slug: 'science-fiction' },
                  { name: 'Short', slug: 'short' },
                  { name: 'Sports', slug: 'sports' },
                  { name: 'Sporting Event', slug: 'sporting-event' },
                  { name: 'Suspense', slug: 'suspense' },
                  { name: 'Thriller', slug: 'thriller' },
                  { name: 'Tv Movie', slug: 'tv-movie' },
                  { name: 'War', slug: 'war' },
                  { name: 'Western', slug: 'western' },
                ],
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get genres',
    tags: ['Genres'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]) }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
