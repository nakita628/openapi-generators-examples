import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AwardSchema,
  DistrictListSchema,
  EventSchema,
  EventSimpleSchema,
  MatchSchema,
  MatchSimpleSchema,
  MediaSchema,
  TeamSchema,
  TeamEventStatusSchema,
  TeamRobotSchema,
  TeamSimpleSchema,
  NotModifiedResponse,
  UnauthorizedResponse,
} from '../components'

export const teamHandler = new Hono()
  .get(
    '/team/:team_key',
    describeRoute({
      description: 'Gets a `Team` object for the team referenced by the given key.',
      operationId: 'getTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeamSchema) } },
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
      tags: ['team'],
    }),
    validator('param', type({ team_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/awards',
    describeRoute({
      description: 'Gets a list of awards the given team has won.',
      operationId: 'getTeamAwards',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AwardSchema).array()) } },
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
      tags: ['team'],
    }),
    validator('param', type({ team_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/awards/:year',
    describeRoute({
      description: 'Gets a list of awards the given team has won in a given year.',
      operationId: 'getTeamAwardsByYear',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AwardSchema).array()) } },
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
      tags: ['team'],
    }),
    validator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/districts',
    describeRoute({
      description:
        'Gets an array of districts representing each year the team was in a district. Will return an empty array if the team was never in a district.',
      operationId: 'getTeamDistricts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DistrictListSchema).array()) } },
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
      tags: ['team', 'district'],
    }),
    validator('param', type({ team_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/awards',
    describeRoute({
      description: 'Gets a list of awards the given team won at the given event.',
      operationId: 'getTeamEventAwards',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AwardSchema).array()) } },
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
      tags: ['team', 'event'],
    }),
    validator('param', type({ team_key: 'string', event_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/matches',
    describeRoute({
      description: 'Gets a list of matches for the given team and event.',
      operationId: 'getTeamEventMatches',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MatchSchema).array()) } },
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
      tags: ['team', 'event', 'match'],
    }),
    validator('param', type({ team_key: 'string', event_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/matches/keys',
    describeRoute({
      description: 'Gets a list of match keys for matches for the given team and event.',
      operationId: 'getTeamEventMatchesKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string[]').describe('Array of Match Keys')),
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
      tags: ['team', 'event', 'match'],
    }),
    validator('param', type({ team_key: 'string', event_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/matches/simple',
    describeRoute({
      description: 'Gets a short-form list of matches for the given team and event.',
      operationId: 'getTeamEventMatchesSimple',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MatchSchema).array()) } },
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
      tags: ['team', 'event', 'match'],
    }),
    validator('param', type({ team_key: 'string', event_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/event/:event_key/status',
    describeRoute({
      description: 'Gets the competition rank and status of the team at the given event.',
      operationId: 'getTeamEventStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeamEventStatusSchema) } },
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
      tags: ['team', 'event'],
    }),
    validator('param', type({ team_key: 'string', event_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events',
    describeRoute({
      description: 'Gets a list of all events this team has competed at.',
      operationId: 'getTeamEvents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(EventSchema).array()) } },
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
      tags: ['team', 'event'],
    }),
    validator('param', type({ team_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/keys',
    describeRoute({
      description: 'Gets a list of the event keys for all events this team has competed at.',
      operationId: 'getTeamEventsKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string[]').describe('Array of Event Keys')),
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
      tags: ['team', 'event'],
    }),
    validator('param', type({ team_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/simple',
    describeRoute({
      description: 'Gets a short-form list of all events this team has competed at.',
      operationId: 'getTeamEventsSimple',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(EventSimpleSchema).array()) } },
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
      tags: ['team', 'event'],
    }),
    validator('param', type({ team_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year',
    describeRoute({
      description: 'Gets a list of events this team has competed at in the given year.',
      operationId: 'getTeamEventsByYear',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(EventSchema).array()) } },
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
      tags: ['team', 'event'],
    }),
    validator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year/keys',
    describeRoute({
      description:
        'Gets a list of the event keys for events this team has competed at in the given year.',
      operationId: 'getTeamEventsByYearKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string[]').describe('Array of Event Keys')),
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
      tags: ['team', 'event'],
    }),
    validator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year/simple',
    describeRoute({
      description: 'Gets a short-form list of events this team has competed at in the given year.',
      operationId: 'getTeamEventsByYearSimple',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(EventSimpleSchema).array()) } },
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
      tags: ['team', 'event'],
    }),
    validator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/events/:year/statuses',
    describeRoute({
      description:
        'Gets a key-value list of the event statuses for events this team has competed at in the given year.',
      operationId: 'getTeamEventsStatusesByYear',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ '[string]': TeamEventStatusSchema }).describe(
                  'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
                ),
              ),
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
      tags: ['list', 'team', 'event'],
    }),
    validator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/matches/:year',
    describeRoute({
      description: 'Gets a list of matches for the given team and year.',
      operationId: 'getTeamMatchesByYear',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MatchSchema).array()) } },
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
      tags: ['team', 'match'],
    }),
    validator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/matches/:year/keys',
    describeRoute({
      description: 'Gets a list of match keys for matches for the given team and year.',
      operationId: 'getTeamMatchesByYearKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string[]').describe('Array of Match Keys')),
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
      tags: ['team', 'match'],
    }),
    validator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/matches/:year/simple',
    describeRoute({
      description: 'Gets a short-form list of matches for the given team and year.',
      operationId: 'getTeamMatchesByYearSimple',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MatchSimpleSchema).array()) } },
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
      tags: ['team', 'match'],
    }),
    validator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/media/tag/:media_tag',
    describeRoute({
      description: 'Gets a list of Media (videos / pictures) for the given team and tag.',
      operationId: 'getTeamMediaByTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MediaSchema).array()) } },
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
      tags: ['team'],
    }),
    validator('param', type({ team_key: 'string', media_tag: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/media/tag/:media_tag/:year',
    describeRoute({
      description: 'Gets a list of Media (videos / pictures) for the given team, tag and year.',
      operationId: 'getTeamMediaByTagYear',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MediaSchema).array()) } },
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
      tags: ['team'],
    }),
    validator(
      'param',
      type({
        team_key: 'string',
        media_tag: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/media/:year',
    describeRoute({
      description: 'Gets a list of Media (videos / pictures) for the given team and year.',
      operationId: 'getTeamMediaByYear',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MediaSchema).array()) } },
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
      tags: ['team'],
    }),
    validator(
      'param',
      type({
        team_key: 'string',
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/robots',
    describeRoute({
      description:
        'Gets a list of year and robot name pairs for each year that a robot name was provided. Will return an empty array if the team has never named a robot.',
      operationId: 'getTeamRobots',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamRobotSchema).array()) } },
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
      tags: ['team'],
    }),
    validator('param', type({ team_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/simple',
    describeRoute({
      description: 'Gets a `Team_Simple` object for the team referenced by the given key.',
      operationId: 'getTeamSimple',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeamSimpleSchema) } },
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
      tags: ['team'],
    }),
    validator('param', type({ team_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/social_media',
    describeRoute({
      description: 'Gets a list of Media (social media) for the given team.',
      operationId: 'getTeamSocialMedia',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MediaSchema).array()) } },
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
      tags: ['team'],
    }),
    validator('param', type({ team_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/:team_key/years_participated',
    describeRoute({
      description:
        'Gets a list of years in which the team participated in at least one competition.',
      operationId: 'getTeamYearsParticipated',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('number.integer[]')) } },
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
      tags: ['team'],
    }),
    validator('param', type({ team_key: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
