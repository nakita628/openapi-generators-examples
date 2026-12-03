import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DeletePodcastResponseSchema,
  GetPodcastRecommendationsResponseSchema,
  GetPodcastsInBatchResponseSchema,
  PodcastAudienceResponseSchema,
  PodcastFullSchema,
  SubmitPodcastFormSchema,
  SubmitPodcastResponseSchema,
  BadRequestResponse,
  NotFoundResponse,
  ServerErrorResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const podcastsHandler = new Hono()
  .post(
    '/podcasts',
    describeRoute({
      description:
        'Batch fetch basic meta data for up to 10 podcasts.\nThis endpoint could be used to build something like OPML import,\nallowing users to import a bunch of podcasts via rss urls.\nFor detailed meta data (including episodes) of an individual podcast, you need to use `GET /podcasts/{id}`. This endpoint is available only in the PRO/ENTERPRISE plan.\n',
      operationId: 'getPodcastsInBatch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetPodcastsInBatchResponseSchema) } },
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
              description: 'Pagination through latest episodes.',
              operationId: 'getPodcastsInBatch',
              parameters: { next_episode_pub_date: '$response.body#/next_episode_pub_date' },
            },
          },
        },
        '401': UnauthorizedResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Batch fetch basic meta data for podcasts',
      tags: ['Directory API'],
    }),
    validator('header', type({ 'x-listenapi-key': 'string' })),
    validator(
      'form',
      type({
        'ids?': type('string').describe('Comma-separated list of podcast ids.'),
        'itunes_ids?': type('string').describe(
          'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
        ),
        'next_episode_pub_date?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
          ),
        'rsses?': type('string').describe('Comma-separated rss urls.'),
        'show_latest_episodes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1')
          .describe(
            'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
          ),
        'spotify_ids?': type('string').describe(
          'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/podcasts/submit',
    describeRoute({
      description:
        'Podcast hosting services can use this endpoint to help your users directly submit a new podcast to Listen Notes database. If the podcast doesn\'t exist in the database, "status" in the response will be "in review", and we\'ll review it within 12 hours. If the podcast exists, "status" in the response will be "found". If this submission is rejected, "status" in the response will be "rejected". You can use `POST /podcasts` to check if multiple podcasts exist in the database. If you want to get a notification once the podcast is accepted, you can either specify the "email" parameter or configure a webhook url in the dashboard: listennotes.com/api/dashboard/#webhooks\n',
      operationId: 'submitPodcast',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubmitPodcastResponseSchema) } },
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
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Submit a podcast to Listen Notes database',
      tags: ['Podcaster API'],
    }),
    validator('header', type({ 'x-listenapi-key': 'string' })),
    validator('form', SubmitPodcastFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id',
    describeRoute({
      description:
        'Fetch detailed meta data and episodes for a specific podcast (up to 10 episodes each time).\nYou can use the **next_episode_pub_date** parameter to do pagination and fetch more episodes.\n',
      operationId: 'getPodcastById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PodcastFullSchema) } },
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
              description: 'Pagination through episodes.',
              operationId: 'getPodcastById',
              parameters: { next_episode_pub_date: '$response.body#/next_episode_pub_date' },
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Fetch detailed meta data and episodes for a podcast by id',
      tags: ['Directory API'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'next_episode_pub_date?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': "'recent_first' | 'oldest_first'",
      }),
    ),
    validator('header', type({ 'x-listenapi-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/podcasts/:id',
    describeRoute({
      description:
        'Podcast hosting services can use this endpoint to streamline the process of podcast deletion on behave of their users (podcasters). We will review the deletion request within 12 hours. If the podcast is already deleted, the "status" field in the response will be "deleted". Otherwise, the status field will be "in review". If you want to get a notification once the podcast is deleted, you can configure a webhook url in the dashboard: listennotes.com/api/dashboard/#webhooks\n',
      operationId: 'deletePodcastById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeletePodcastResponseSchema) } },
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
      summary: 'Request to delete a podcast',
      tags: ['Podcaster API'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'reason?': 'string' })),
    validator('header', type({ 'x-listenapi-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/audience',
    describeRoute({
      description:
        'Fetch audience demographics for a podcast - 1) directly measured on the Listen Notes platform; 2) only supports audience breakdown by regions for now; 3) not every podcast has data.',
      operationId: 'getPodcastAudience',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PodcastAudienceResponseSchema) } },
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
      summary: 'Fetch audience demographics for a podcast',
      tags: ['Insights API'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'x-listenapi-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/recommendations',
    describeRoute({
      description: 'Fetch up to 8 podcast recommendations based on the given podcast id.',
      operationId: 'getPodcastRecommendations',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetPodcastRecommendationsResponseSchema) },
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
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Fetch recommendations for a podcast',
      tags: ['Directory API'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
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
