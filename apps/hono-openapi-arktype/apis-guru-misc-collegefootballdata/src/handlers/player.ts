import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PlayerSearchResultSchema,
  PlayerUsageSchema,
  PortalPlayerSchema,
  ReturningProductionSchema,
} from '../components'

export const playerHandler = new Hono()
  .get(
    '/player/portal',
    describeRoute({
      description: 'Transfer portal by season',
      operationId: 'getTransferPortal',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PortalPlayerSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Transfer portal by season',
      tags: ['players'],
    }),
    validator(
      'query',
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/player/returning',
    describeRoute({
      description: 'Returning production metrics',
      operationId: 'getReturningProduction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(ReturningProductionSchema).array()) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team returning production metrics',
      tags: ['players'],
    }),
    validator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2014'),
        'team?': 'string',
        'conference?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/player/search',
    describeRoute({
      description: 'Search for players',
      operationId: 'playerSearch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerSearchResultSchema).array()) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Search for player information',
      tags: ['players'],
    }),
    validator(
      'query',
      type({
        searchTerm: 'string',
        'position?': 'string',
        'team?': 'string',
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/player/usage',
    describeRoute({
      description: 'Player usage metrics by season',
      operationId: 'getPlayerUsage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerUsageSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player usage metrics broken down by season',
      tags: ['players'],
    }),
    validator(
      'query',
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2013'),
        'team?': 'string',
        'conference?': 'string',
        'position?': 'string',
        'playerId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
