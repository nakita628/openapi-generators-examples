import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BestPodcastsResponseSchema,
  NotFoundResponse,
  ServerErrorResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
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

export const bestPodcastsHandler = new Hono().get(
  '/best_podcasts',
  describeRoute({
    description:
      'Get a list of curated best podcasts by genre,\nwhich are curated by Listen Notes staffs based on various signals from the Internet, e.g.,\ntop charts on other podcast platforms, recommendations from mainstream media,\nuser activities on listennotes.com...\nYou can get the genre ids from `GET /genres` endpoint.\nThis endpoint returns same data as https://www.listennotes.com/best-podcasts/\n',
    operationId: 'getBestPodcasts',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BestPodcastsResponseSchema)) },
        },
        description: 'OK',
        headers: {
          'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
          'X-ListenAPI-NextBillingDate': {
            $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
          },
          'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
          'X-listenAPI-Latency-Seconds': {
            $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
          },
        },
        links: {
          paginate: {
            description: 'Pagination through podcasts.',
            operationId: 'getBestPodcasts',
            parameters: { page: '$response.body#/next_page_number' },
          },
        },
      },
      '401': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': TooManyRequestsResponse,
      '5XX': ServerErrorResponse,
    },
    summary: 'Fetch a list of best podcasts by genre',
    tags: ['Directory API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        genre_id: Type.Optional(Type.String({ examples: [93] })),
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
        region: Type.Optional(Type.String({ examples: ['us'], default: 'us' })),
        publisher_region: Type.Optional(Type.String()),
        language: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('recent_added_first'),
              Type.Literal('oldest_added_first'),
              Type.Literal('recent_published_first'),
              Type.Literal('oldest_published_first'),
              Type.Literal('listen_score'),
            ],
            { default: 'recent_added_first' },
          ),
        ),
        safe_mode: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0], default: 0 }),
        ),
      }),
    ),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ 'x-listenapi-key': Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
