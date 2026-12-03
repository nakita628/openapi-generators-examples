import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GameSchema,
  GameMediaSchema,
  GameWeatherSchema,
  PlayerGameSchema,
  TeamGameSchema,
} from '../components'

export const gamesHandler = new Hono()
  .get(
    '/games',
    describeRoute({
      description: 'Get game results',
      operationId: 'getGames',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GameSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Games and results',
      tags: ['games'],
    }),
    validator(
      'query',
      type({
        year: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1869'),
        'week?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 16'),
        'seasonType?': 'string',
        'team?': 'string',
        'home?': 'string',
        'away?': 'string',
        'conference?': 'string',
        'division?': 'string',
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/media',
    describeRoute({
      description: 'Game media information (TV, radio, etc)',
      operationId: 'getGameMedia',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GameMediaSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Game media information and schedules',
      tags: ['games'],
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
        'seasonType?': 'string',
        'team?': 'string',
        'conference?': 'string',
        'mediaType?': 'string',
        'classification?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/players',
    describeRoute({
      description: 'Player stats broken down by game',
      operationId: 'getPlayerGameStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayerGameSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player game stats',
      tags: ['games'],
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
        'seasonType?': 'string',
        'team?': 'string',
        'conference?': 'string',
        'category?': 'string',
        'gameId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/teams',
    describeRoute({
      description: 'Team stats broken down by game',
      operationId: 'getTeamGameStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamGameSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team game stats',
      tags: ['games'],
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
        'seasonType?': 'string',
        'team?': 'string',
        'conference?': 'string',
        'gameId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'classification?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/weather',
    describeRoute({
      description: 'Weather information for the hour of kickoff',
      operationId: 'getGameWeather',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GameWeatherSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Game weather information (Patreon only)',
      tags: ['games'],
    }),
    validator(
      'query',
      type({
        'gameId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
        'seasonType?': 'string',
        'team?': 'string',
        'conference?': 'string',
        'classification?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
