import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GifSchema,
  MetaSchema,
  PaginationSchema,
  BadRequestResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
} from '../components'

export const gifsHandler = new Hono()
  .get(
    '/gifs',
    describeRoute({
      description: 'A multiget version of the get GIF by ID endpoint.\n',
      operationId: 'getGifsById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    data: v.array(GifSchema),
                    meta: MetaSchema,
                    pagination: PaginationSchema,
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
      summary: 'Get GIFs by ID',
      tags: ['gifs'],
    }),
    validator('query', v.partial(v.object({ ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gifs/random',
    describeRoute({
      description:
        'Returns a random GIF, limited by tag. Excluding the tag parameter will return a random GIF from the GIPHY catalog.\n',
      operationId: 'randomGif',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: GifSchema, meta: MetaSchema }))),
            },
          },
          description: '',
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      summary: 'Random GIF',
      tags: ['gifs'],
    }),
    validator('query', v.partial(v.object({ tag: v.string(), rating: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gifs/search',
    describeRoute({
      description:
        'Search all GIPHY GIFs for a word or phrase. Punctuation will be stripped and ignored.  Use a plus or url encode for phrases. Example paul+rudd, ryan+gosling or american+psycho.\n',
      operationId: 'searchGifs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    data: v.array(GifSchema),
                    meta: MetaSchema,
                    pagination: PaginationSchema,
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
      summary: 'Search GIFs',
      tags: ['gifs'],
    }),
    validator(
      'query',
      v.object({
        q: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        rating: v.optional(v.string()),
        lang: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gifs/translate',
    describeRoute({
      description:
        'The translate API draws on search, but uses the GIPHY `special sauce` to handle translating from one vocabulary to another. In this case, words and phrases to GIF\n',
      operationId: 'translateGif',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: GifSchema, meta: MetaSchema }))),
            },
          },
          description: '',
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      summary: 'Translate phrase to GIF',
      tags: ['gifs'],
    }),
    validator('query', v.object({ s: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gifs/trending',
    describeRoute({
      description:
        'Fetch GIFs currently trending online. Hand curated by the GIPHY editorial team.  The data returned mirrors the GIFs showcased on the GIPHY homepage. Returns 25 results by default.\n',
      operationId: 'trendingGifs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    data: v.array(GifSchema),
                    meta: MetaSchema,
                    pagination: PaginationSchema,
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
      summary: 'Trending GIFs',
      tags: ['gifs'],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        rating: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gifs/:gifId',
    describeRoute({
      description: "Returns a GIF given that GIF's unique ID\n",
      operationId: 'getGifById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: GifSchema, meta: MetaSchema }))),
            },
          },
          description: '',
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
      summary: 'Get GIF by Id',
      tags: ['gifs'],
    }),
    validator(
      'param',
      v.object({
        gifId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
