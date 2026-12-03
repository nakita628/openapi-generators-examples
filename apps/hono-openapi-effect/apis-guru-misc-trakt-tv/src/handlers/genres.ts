import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'trakt-api-version': Schema.optionalKey(Schema.String),
        'trakt-api-key': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
