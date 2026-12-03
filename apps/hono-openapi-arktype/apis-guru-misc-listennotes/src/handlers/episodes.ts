import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EpisodeFullSchema,
  GetEpisodeRecommendationsResponseSchema,
  GetEpisodesInBatchFormSchema,
  GetEpisodesInBatchResponseSchema,
  NotFoundResponse,
  ServerErrorResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const episodesHandler = new Hono()
  .post(
    '/episodes',
    describeRoute({
      description:
        'Batch fetch basic meta data for up to 10 episodes. This endpoint could be used to implement custom playlists for individual episodes. For detailed meta data of an individual episode, you need to use `GET /episodes/{id}`. This endpoint is available only in the PRO/ENTERPRISE plan.\n',
      operationId: 'getEpisodesInBatch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetEpisodesInBatchResponseSchema) } },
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
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Batch fetch basic meta data for episodes',
      tags: ['Directory API'],
    }),
    validator('header', type({ 'x-listenapi-key': 'string' })),
    validator('form', GetEpisodesInBatchFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:id',
    describeRoute({
      description: 'Fetch detailed meta data for a specific episode.',
      operationId: 'getEpisodeById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EpisodeFullSchema) } },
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
      summary: 'Fetch detailed meta data for an episode by id',
      tags: ['Directory API'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'show_transcript?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-listenapi-key': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:id/recommendations',
    describeRoute({
      description: 'Fetch up to 8 episode recommendations based on the given episode id.',
      operationId: 'getEpisodeRecommendations',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetEpisodeRecommendationsResponseSchema) },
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
      summary: 'Fetch recommendations for an episode',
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
