import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GifSchema,
  MetaSchema,
  PaginationSchema,
  BadRequestResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
} from '../components'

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
                z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }),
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
      z.object({ tag: z.string().exactOptional(), rating: z.string().exactOptional() }),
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
                z.object({
                  data: z.array(GifSchema).exactOptional(),
                  meta: MetaSchema.exactOptional(),
                  pagination: PaginationSchema.exactOptional(),
                }),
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
      z.object({
        q: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        rating: z.string().exactOptional(),
        lang: z.string().exactOptional(),
      }),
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
                z.object({ data: GifSchema.exactOptional(), meta: MetaSchema.exactOptional() }),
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
    validator('query', z.object({ s: z.string() })),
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
                z.object({
                  data: z.array(GifSchema).exactOptional(),
                  meta: MetaSchema.exactOptional(),
                  pagination: PaginationSchema.exactOptional(),
                }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        rating: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
