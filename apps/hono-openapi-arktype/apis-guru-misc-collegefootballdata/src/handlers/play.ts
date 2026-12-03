import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../components'

export const playHandler = new Hono()
  .get(
    '/play/stat/types',
    describeRoute({
      description: 'Type of play stats',
      operationId: 'getPlayStatTypes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayStatTypeSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Types of player play stats',
      tags: ['plays'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/play/stats',
    describeRoute({
      description: 'Gets player stats associated by play (limit 1000)',
      operationId: 'getPlayStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayStatSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Play stats by play',
      tags: ['plays'],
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
        'gameId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'athleteId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'statTypeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'seasonType?': 'string',
        'conference?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/play/types',
    describeRoute({
      description: 'Types of plays',
      operationId: 'getPlayTypes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayTypeSchema).array()) } },
          description: 'successful operation',
        },
      },
      summary: 'Play types',
      tags: ['plays'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
