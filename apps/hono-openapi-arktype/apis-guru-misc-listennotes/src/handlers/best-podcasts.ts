import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BestPodcastsResponseSchema,
  NotFoundResponse,
  ServerErrorResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const bestPodcastsHandler = new Hono().get(
  '/best_podcasts',
  describeRoute({
    description:
      'Get a list of curated best podcasts by genre,\nwhich are curated by Listen Notes staffs based on various signals from the Internet, e.g.,\ntop charts on other podcast platforms, recommendations from mainstream media,\nuser activities on listennotes.com...\nYou can get the genre ids from `GET /genres` endpoint.\nThis endpoint returns same data as https://www.listennotes.com/best-podcasts/\n',
    operationId: 'getBestPodcasts',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BestPodcastsResponseSchema) } },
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
    type({
      'genre_id?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': 'string',
      'publisher_region?': 'string',
      'language?': 'string',
      'sort?':
        "'recent_added_first' | 'oldest_added_first' | 'recent_published_first' | 'oldest_published_first' | 'listen_score'",
      'safe_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    }),
  ),
  validator('header', type({ 'x-listenapi-key': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
