import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DistrictRankingSchema,
  EventSchema,
  EventSimpleSchema,
  TeamSchema,
  TeamSimpleSchema,
  NotModifiedResponse,
  UnauthorizedResponse,
} from '../components'

export const districtHandler = new Hono()
  .get(
    '/district/:district_key/events',
    describeRoute({
      description: 'Gets a list of events in the given district.',
      operationId: 'getDistrictEvents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(EventSchema)) } },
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
      tags: ['district', 'event', 'list'],
    }),
    validator('param', z.object({ district_key: z.string() })),
    validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/events/keys',
    describeRoute({
      description: 'Gets a list of event keys for events in the given district.',
      operationId: 'getDistrictEventsKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.array(z.string()).meta({ description: 'Array of Event Keys' })),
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
      tags: ['district', 'event', 'list'],
    }),
    validator('param', z.object({ district_key: z.string() })),
    validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/events/simple',
    describeRoute({
      description: 'Gets a short-form list of events in the given district.',
      operationId: 'getDistrictEventsSimple',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(EventSimpleSchema)) } },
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
      tags: ['district', 'event', 'list'],
    }),
    validator('param', z.object({ district_key: z.string() })),
    validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/rankings',
    describeRoute({
      description: 'Gets a list of team district rankings for the given district.',
      operationId: 'getDistrictRankings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DistrictRankingSchema)) } },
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
      tags: ['district', 'team', 'list'],
    }),
    validator('param', z.object({ district_key: z.string() })),
    validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams',
    describeRoute({
      description: 'Gets a list of `Team` objects that competed in events in the given district.',
      operationId: 'getDistrictTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamSchema)) } },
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
      tags: ['district', 'team', 'list'],
    }),
    validator('param', z.object({ district_key: z.string() })),
    validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams/keys',
    describeRoute({
      description: 'Gets a list of `Team` objects that competed in events in the given district.',
      operationId: 'getDistrictTeamsKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.array(z.string()).meta({ description: 'Array of Team Keys' })),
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
      tags: ['district', 'team', 'list'],
    }),
    validator('param', z.object({ district_key: z.string() })),
    validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district/:district_key/teams/simple',
    describeRoute({
      description:
        'Gets a short-form list of `Team` objects that competed in events in the given district.',
      operationId: 'getDistrictTeamsSimple',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamSimpleSchema)) } },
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
      tags: ['district', 'team', 'list'],
    }),
    validator('param', z.object({ district_key: z.string() })),
    validator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
