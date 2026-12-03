import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CuratedListFullSchema,
  GetCuratedPodcastsResponseSchema,
  NotFoundResponse,
  ServerErrorResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const curatedPodcastsHandler = new Hono()
  .get(
    '/curated_podcasts',
    describeRoute({
      description:
        "A bunch of curated lists from online media. For each list, you'll get basic info of up to 5 podcasts. To get detailed meta data of all podcasts in a specific list, you need to use `GET /curated_podcasts/{id}`. We add new curated lists to the database on a daily basis.\n",
      operationId: 'getCuratedPodcasts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetCuratedPodcastsResponseSchema) } },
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
              description: 'Pagination through curated lists.',
              operationId: 'getCuratedPodcasts',
              parameters: { page: '$response.body#/next_page_number' },
            },
          },
        },
        '401': UnauthorizedResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Fetch curated lists of podcasts',
      tags: ['Directory API'],
    }),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    validator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curated_podcasts/:id',
    describeRoute({
      description:
        'Get detailed meta data of all podcasts in a specific curated list.\nThis endpoint returns same data as https://www.listennotes.com/curated-podcasts/\n',
      operationId: 'getCuratedPodcastById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CuratedListFullSchema) } },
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
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Fetch a curated list of podcasts by id',
      tags: ['Directory API'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['SDFKduyJ47r'] })) }),
    ),
    validator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
