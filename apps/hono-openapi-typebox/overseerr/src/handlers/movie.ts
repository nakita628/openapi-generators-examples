import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MovieResultSchema, MovieDetailsSchema } from '../components'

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

export const movieHandler = new Hono()
  .get(
    '/movie/:movieId',
    describeRoute({
      summary: 'Get movie details',
      description: 'Returns full movie details in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'Movie details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MovieDetailsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          movieId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ language: Type.Optional(Type.String({ examples: ['en'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movie/:movieId/recommendations',
    describeRoute({
      summary: 'Get recommended movies',
      description:
        'Returns list of recommended movies based on provided movie ID in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'List of movies',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    page: Type.Optional(Type.Number({ examples: [1] })),
                    totalPages: Type.Optional(Type.Number({ examples: [20] })),
                    totalResults: Type.Optional(Type.Number({ examples: [200] })),
                    results: Type.Optional(Type.Array(MovieResultSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          movieId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          language: Type.Optional(Type.String({ examples: ['en'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movie/:movieId/similar',
    describeRoute({
      summary: 'Get similar movies',
      description: 'Returns list of similar movies based on the provided movieId in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'List of movies',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    page: Type.Optional(Type.Number({ examples: [1] })),
                    totalPages: Type.Optional(Type.Number({ examples: [20] })),
                    totalResults: Type.Optional(Type.Number({ examples: [200] })),
                    results: Type.Optional(Type.Array(MovieResultSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          movieId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          language: Type.Optional(Type.String({ examples: ['en'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movie/:movieId/ratings',
    describeRoute({
      summary: 'Get movie ratings',
      description: 'Returns ratings based on the provided movieId in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'Ratings returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    title: Type.Optional(Type.String({ examples: ['Mulan'] })),
                    year: Type.Optional(Type.Number({ examples: [2020] })),
                    url: Type.Optional(
                      Type.String({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
                    ),
                    criticsScore: Type.Optional(Type.Number({ examples: [85] })),
                    criticsRating: Type.Optional(
                      Type.Union([
                        Type.Literal('Rotten'),
                        Type.Literal('Fresh'),
                        Type.Literal('Certified Fresh'),
                      ]),
                    ),
                    audienceScore: Type.Optional(Type.Number({ examples: [65] })),
                    audienceRating: Type.Optional(
                      Type.Union([Type.Literal('Spilled'), Type.Literal('Upright')]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          movieId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movie/:movieId/ratingscombined',
    describeRoute({
      summary: 'Get RT and IMDB movie ratings combined',
      description:
        'Returns ratings from RottenTomatoes and IMDB based on the provided movieId in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'Ratings returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    rt: Type.Optional(
                      Type.Object({
                        title: Type.Optional(Type.String({ examples: ['Mulan'] })),
                        year: Type.Optional(Type.Number({ examples: [2020] })),
                        url: Type.Optional(
                          Type.String({
                            examples: ['http://www.rottentomatoes.com/m/mulan_2020/'],
                          }),
                        ),
                        criticsScore: Type.Optional(Type.Number({ examples: [85] })),
                        criticsRating: Type.Optional(
                          Type.Union([
                            Type.Literal('Rotten'),
                            Type.Literal('Fresh'),
                            Type.Literal('Certified Fresh'),
                          ]),
                        ),
                        audienceScore: Type.Optional(Type.Number({ examples: [65] })),
                        audienceRating: Type.Optional(
                          Type.Union([Type.Literal('Spilled'), Type.Literal('Upright')]),
                        ),
                      }),
                    ),
                    imdb: Type.Optional(
                      Type.Object({
                        title: Type.Optional(Type.String({ examples: ['I am Legend'] })),
                        url: Type.Optional(
                          Type.String({ examples: ['https://www.imdb.com/title/tt0480249'] }),
                        ),
                        criticsScore: Type.Optional(Type.Number({ examples: [6.5] })),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          movieId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
