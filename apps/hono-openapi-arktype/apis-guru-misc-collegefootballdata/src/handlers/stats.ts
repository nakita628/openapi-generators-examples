import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AdvancedGameStatSchema,
  AdvancedSeasonStatSchema,
  PlayerSeasonStatSchema,
  TeamSeasonStatSchema,
} from '../components'

export const statsHandler = new Hono()
  .get(
    '/stats/categories',
    describeRoute({
      description: 'Stat category list',
      operationId: 'getStatCategories',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
          description: 'successful operation',
        },
      },
      summary: 'Team stat categories',
      tags: ['stats'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/game/advanced',
    describeRoute({
      description: 'Advanced team game stats',
      operationId: 'getAdvancedTeamGameStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AdvancedGameStatSchema).array()) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Advanced team metrics by game',
      tags: ['stats'],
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
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'team?': 'string',
        'opponent?': 'string',
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'seasonType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/player/season',
    describeRoute({
      description: 'Season player stats',
      operationId: 'getPlayerSeasonStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PlayerSeasonStatSchema).array()) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player stats by season',
      tags: ['players'],
    }),
    validator(
      'query',
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'team?': 'string',
        'conference?': 'string',
        'startWeek?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'endWeek?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'seasonType?': 'string',
        'category?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/season',
    describeRoute({
      description: 'Team season stats',
      operationId: 'getTeamSeasonStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSeasonStatSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team statistics by season',
      tags: ['stats'],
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
        'startWeek?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'endWeek?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/season/advanced',
    describeRoute({
      description: 'Advanced team season stats',
      operationId: 'getAdvancedTeamSeasonStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AdvancedSeasonStatSchema).array()) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Advanced team metrics by season',
      tags: ['stats'],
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
        'excludeGarbageTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'startWeek?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'endWeek?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
