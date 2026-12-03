import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MatchSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/simple',
    describeRoute({
      description: 'Gets a short-form `Match` object for the given match key.',
      operationId: 'getMatchSimple',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MatchSimpleSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/match/:match_key/zebra_motionworks',
    describeRoute({
      description: 'Gets Zebra MotionWorks data for a Match for the given match key.',
      operationId: 'getMatchZebra',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ZebraSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
