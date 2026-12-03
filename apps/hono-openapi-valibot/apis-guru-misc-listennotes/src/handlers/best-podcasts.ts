import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      genre_id: v.optional(v.pipe(v.string(), v.metadata({ examples: [93] }))),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      region: v.pipe(v.optional(v.string(), 'us'), v.metadata({ examples: ['us'] })),
      publisher_region: v.optional(v.string()),
      language: v.optional(v.string()),
      sort: v.optional(
        v.picklist([
          'recent_added_first',
          'oldest_added_first',
          'recent_published_first',
          'oldest_published_first',
          'listen_score',
        ]),
        'recent_added_first',
      ),
      safe_mode: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
          '0',
        ),
        v.metadata({ examples: [0], default: 0 }),
      ),
    }),
  ),
  validator('header', v.object({ 'x-listenapi-key': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
