import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MatchSchema,
  MatchSimpleSchema,
  ZebraSchema,
  NotModifiedResponse,
  UnauthorizedResponse,
} from '../components'

export const matchHandler = new Hono()
  .get(
    '/match/:match_key',
    describeRoute({
      description: 'Gets a `Match` object for the given match key.',
      operationId: 'getMatch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MatchSchema) } },
          description: 'Successful response',
          headers: {
            'Cache-Control': {
              description:
                'The `Cache-Control` header, in particular the `max-age` value, contains the number of seconds the result should be considered valid for. During this time subsequent calls should return from the local cache directly.',
              schema: { type: 'string' },
            },
            ETag: {
              description:
                'Specifies the version of the most recent response. Used by clients in the `If-None-Match` request header.',
              schema: { type: 'string' },
            },
          },
        },
        '304': NotModifiedResponse,
        '401': UnauthorizedResponse,
      },
      security: [{ apiKey: [] }],
      tags: ['match'],
    }),
    validator('param', z.object({ match_key: z.string() })),
    validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/simple',
    describeRoute({
      description: 'Gets a short-form `Match` object for the given match key.',
      operationId: 'getMatchSimple',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MatchSimpleSchema) } },
          description: 'Successful response',
          headers: {
            'Cache-Control': {
              description:
                'The `Cache-Control` header, in particular the `max-age` value, contains the number of seconds the result should be considered valid for. During this time subsequent calls should return from the local cache directly.',
              schema: { type: 'string' },
            },
            ETag: {
              description:
                'Specifies the version of the most recent response. Used by clients in the `If-None-Match` request header.',
              schema: { type: 'string' },
            },
          },
        },
        '304': NotModifiedResponse,
        '401': UnauthorizedResponse,
      },
      security: [{ apiKey: [] }],
      tags: ['match'],
    }),
    validator('param', z.object({ match_key: z.string() })),
    validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/timeseries',
    describeRoute({
      description:
        'Gets an array of game-specific Match Timeseries objects for the given match key or an empty array if not available.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This endpoint and corresponding data models are under *active development* and may change at any time, including in breaking ways.',
      operationId: 'getMatchTimeseries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.object({}))) } },
          description: 'Successful response',
          headers: {
            'Cache-Control': {
              description:
                'The `Cache-Control` header, in particular the `max-age` value, contains the number of seconds the result should be considered valid for. During this time subsequent calls should return from the local cache directly.',
              schema: { type: 'string' },
            },
            ETag: {
              description:
                'Specifies the version of the most recent response. Used by clients in the `If-None-Match` request header.',
              schema: { type: 'string' },
            },
          },
        },
        '304': NotModifiedResponse,
        '401': UnauthorizedResponse,
      },
      security: [{ apiKey: [] }],
      tags: ['match'],
    }),
    validator('param', z.object({ match_key: z.string() })),
    validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/zebra_motionworks',
    describeRoute({
      description: 'Gets Zebra MotionWorks data for a Match for the given match key.',
      operationId: 'getMatchZebra',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ZebraSchema) } },
          description: 'Successful response',
          headers: {
            'Cache-Control': {
              description:
                'The `Cache-Control` header, in particular the `max-age` value, contains the number of seconds the result should be considered valid for. During this time subsequent calls should return from the local cache directly.',
              schema: { type: 'string' },
            },
            ETag: {
              description:
                'Specifies the version of the most recent response. Used by clients in the `If-None-Match` request header.',
              schema: { type: 'string' },
            },
          },
        },
        '304': NotModifiedResponse,
        '401': UnauthorizedResponse,
      },
      security: [{ apiKey: [] }],
      tags: ['match'],
    }),
    validator('param', z.object({ match_key: z.string() })),
    validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
