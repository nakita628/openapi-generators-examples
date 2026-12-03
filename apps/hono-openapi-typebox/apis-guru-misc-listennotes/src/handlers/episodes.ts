import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const episodesHandler = new Hono()
  .post(
    '/episodes',
    describeRoute({
      description:
        'Batch fetch basic meta data for up to 10 episodes. This endpoint could be used to implement custom playlists for individual episodes. For detailed meta data of an individual episode, you need to use `GET /episodes/{id}`. This endpoint is available only in the PRO/ENTERPRISE plan.\n',
      operationId: 'getEpisodesInBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetEpisodesInBatchResponseSchema)),
            },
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
        '429': TooManyRequestsResponse,
        '5XX': ServerErrorResponse,
      },
      summary: 'Batch fetch basic meta data for episodes',
      tags: ['Directory API'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-listenapi-key': Type.String() }))),
    validator('form', toStandardSchemaV1(GetEpisodesInBatchFormSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:id',
    describeRoute({
      description: 'Fetch detailed meta data for a specific episode.',
      operationId: 'getEpisodeById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EpisodeFullSchema)) },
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
      summary: 'Fetch detailed meta data for an episode by id',
      tags: ['Directory API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ examples: ['6b6d65930c5a4f71b254465871fed370'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          show_transcript: Type.Optional(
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
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-listenapi-key': Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetEpisodeRecommendationsResponseSchema)),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          safe_mode: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0], default: 0 }),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-listenapi-key': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
