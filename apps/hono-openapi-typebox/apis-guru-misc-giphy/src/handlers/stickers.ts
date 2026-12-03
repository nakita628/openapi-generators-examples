import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GifSchema,
  MetaSchema,
  PaginationSchema,
  BadRequestResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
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

export const stickersHandler = new Hono()
  .get(
    '/stickers/random',
    describeRoute({
      description:
        'Returns a random GIF, limited by tag. Excluding the tag parameter will return a random GIF from the GIPHY catalog.\n',
      operationId: 'randomSticker',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(GifSchema), meta: Type.Optional(MetaSchema) }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      summary: 'Random Sticker',
      tags: ['stickers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ tag: Type.Optional(Type.String()), rating: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stickers/search',
    describeRoute({
      description:
        'Replicates the functionality and requirements of the classic GIPHY search, but returns animated stickers rather than GIFs.\n',
      operationId: 'searchStickers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(GifSchema)),
                    meta: Type.Optional(MetaSchema),
                    pagination: Type.Optional(PaginationSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Search results',
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      summary: 'Search Stickers',
      tags: ['stickers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          rating: Type.Optional(Type.String()),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stickers/translate',
    describeRoute({
      description:
        'The translate API draws on search, but uses the GIPHY `special sauce` to handle translating from one vocabulary to another. In this case, words and phrases to GIFs.\n',
      operationId: 'translateSticker',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(GifSchema), meta: Type.Optional(MetaSchema) }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      summary: 'Translate phrase to Sticker',
      tags: ['stickers'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ s: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stickers/trending',
    describeRoute({
      description:
        'Fetch Stickers currently trending online. Hand curated by the GIPHY editorial team. Returns 25 results by default.\n',
      operationId: 'trendingStickers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(GifSchema)),
                    meta: Type.Optional(MetaSchema),
                    pagination: Type.Optional(PaginationSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      summary: 'Trending Stickers',
      tags: ['stickers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          rating: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
