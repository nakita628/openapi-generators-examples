import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AnimeSearchQueryRatingSchema,
  AnimeSearchQueryTypeSchema,
  MangaSearchQueryTypeSchema,
  TopAnimeFilterSchema,
  TopMangaFilterSchema,
  TopReviewsTypeEnumSchema,
  AnimeSearchSchema,
  CharactersSearchSchema,
  PaginationSchema,
  UserMetaSchema,
  AnimeMetaSchema,
  MangaMetaSchema,
  MangaSearchSchema,
  PeopleSearchSchema,
  MangaReviewSchema,
  AnimeReviewSchema,
} from '../components'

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

export const topHandler = new Hono()
  .get(
    '/top/anime',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopAnime',
      responses: {
        '200': {
          description: 'Returns top anime',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AnimeSearchSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(AnimeSearchQueryTypeSchema),
          filter: Type.Optional(TopAnimeFilterSchema),
          rating: Type.Optional(AnimeSearchQueryRatingSchema),
          sfw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
  .get(
    '/top/manga',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopManga',
      responses: {
        '200': {
          description: 'Returns top manga',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MangaSearchSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(MangaSearchQueryTypeSchema),
          filter: Type.Optional(TopMangaFilterSchema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
  .get(
    '/top/people',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopPeople',
      responses: {
        '200': {
          description: 'Returns top people',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PeopleSearchSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
  .get(
    '/top/characters',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopCharacters',
      responses: {
        '200': {
          description: 'Returns top characters',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CharactersSearchSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
  .get(
    '/top/reviews',
    describeRoute({
      tags: ['top'],
      operationId: 'getTopReviews',
      responses: {
        '200': {
          description: 'Returns top reviews',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Intersect([
                        Type.Object({
                          data: Type.Optional(
                            Type.Array(
                              Type.Union([
                                Type.Intersect([
                                  Type.Object({ user: Type.Optional(UserMetaSchema) }),
                                  Type.Object({ anime: Type.Optional(AnimeMetaSchema) }),
                                  AnimeReviewSchema,
                                ]),
                                Type.Intersect([
                                  Type.Object({ user: Type.Optional(UserMetaSchema) }),
                                  Type.Object({ manga: Type.Optional(MangaMetaSchema) }),
                                  MangaReviewSchema,
                                ]),
                              ]),
                            ),
                          ),
                        }),
                        PaginationSchema,
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(TopReviewsTypeEnumSchema),
          preliminary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          spoilers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
