import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TeamSchema,
  TeamSimpleSchema,
  NotModifiedResponse,
  UnauthorizedResponse,
} from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams/:page_num',
    describeRoute({
      description: 'Gets a list of `Team` objects, paginated in groups of 500.',
      operationId: 'getTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSchema).array()) } },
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
      tags: ['team', 'list'],
    }),
    validator(
      'param',
      type({
        page_num: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:page_num/keys',
    describeRoute({
      description:
        'Gets a list of Team keys, paginated in groups of 500. (Note, each page will not have 500 teams, but will include the teams within that range of 500.)',
      operationId: 'getTeamsKeys',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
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
      tags: ['team', 'list'],
    }),
    validator(
      'param',
      type({
        page_num: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:page_num/simple',
    describeRoute({
      description: 'Gets a list of short form `Team_Simple` objects, paginated in groups of 500.',
      operationId: 'getTeamsSimple',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSimpleSchema).array()) } },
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
      tags: ['team', 'list'],
    }),
    validator(
      'param',
      type({
        page_num: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:year/:page_num',
    describeRoute({
      description:
        'Gets a list of `Team` objects that competed in the given year, paginated in groups of 500.',
      operationId: 'getTeamsByYear',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSchema).array()) } },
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
      tags: ['team', 'list'],
    }),
    validator(
      'param',
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        page_num: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:year/:page_num/keys',
    describeRoute({
      description:
        'Gets a list Team Keys that competed in the given year, paginated in groups of 500.',
      operationId: 'getTeamsByYearKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type('string[]').describe('Array of Team Keys')),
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
      tags: ['team', 'list'],
    }),
    validator(
      'param',
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        page_num: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:year/:page_num/simple',
    describeRoute({
      description:
        'Gets a list of short form `Team_Simple` objects that competed in the given year, paginated in groups of 500.',
      operationId: 'getTeamsByYearSimple',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSimpleSchema).array()) } },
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
      tags: ['team', 'list'],
    }),
    validator(
      'param',
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        page_num: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
