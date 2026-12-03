import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('header', z.object({ 'x-listenapi-key': z.string() })),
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
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['6b6d65930c5a4f71b254465871fed370'] }) }),
    ),
    validator(
      'query',
      z.object({
        show_transcript: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-listenapi-key': z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        safe_mode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-listenapi-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
