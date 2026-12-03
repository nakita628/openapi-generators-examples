import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GamePPASchema,
  PlayerGamePPASchema,
  PlayerSeasonPPASchema,
  PredictedPointsSchema,
  TeamPPASchema,
} from '../components'

export const ppaHandler = new Hono()
  .get(
    '/ppa/games',
    describeRoute({
      description: 'Predicted Points Added (PPA) by game',
      operationId: 'getGamePPA',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GamePPASchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team Predicated Points Added (PPA/EPA) by game',
      tags: ['metrics'],
    }),
    validator(
      'query',
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'team?': 'string',
        'conference?': 'string',
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'seasonType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ppa/players/games',
    describeRoute({
      description: 'Predicted Points Added (PPA) by player game',
      operationId: 'getPlayerGamePPA',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerGamePPASchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player Predicated Points Added (PPA/EPA) broken down by game',
      tags: ['metrics'],
    }),
    validator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2013'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'team?': 'string',
        'position?': 'string',
        'playerId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'threshold?': 'string',
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'seasonType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ppa/players/season',
    describeRoute({
      description: 'Predicted Points Added (PPA) by player season',
      operationId: 'getPlayerSeasonPPA',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerSeasonPPASchema).array()) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player Predicated Points Added (PPA/EPA) broken down by season',
      tags: ['metrics'],
    }),
    validator(
      'query',
      type({
        'year?': type('string')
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
        'threshold?': 'string',
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ppa/predicted',
    describeRoute({
      description: 'Predicted Points',
      operationId: 'getPredictedPoints',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PredictedPointsSchema).array()) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Predicted Points (i.e. Expected Points or EP)',
      tags: ['metrics'],
    }),
    validator(
      'query',
      type({
        down: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 4'),
        distance: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 99'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ppa/teams',
    describeRoute({
      description: 'Predicted Points Added (PPA)',
      operationId: 'getTeamPPA',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamPPASchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Predicted Points Added (PPA/EPA) data by team',
      tags: ['metrics'],
    }),
    validator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2001'),
        'team?': 'string',
        'conference?': 'string',
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
