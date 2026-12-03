import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConferenceSPRatingSchema,
  TeamEloRatingSchema,
  TeamSPRatingSchema,
  TeamSRSRatingSchema,
} from '../components'

export const ratingsHandler = new Hono()
  .get(
    '/ratings/elo',
    describeRoute({
      description: 'Elo rating data',
      operationId: 'getEloRatings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamEloRatingSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical Elo ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      type({
        'year?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'week?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'team?': 'string',
        'conference?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ratings/sp',
    describeRoute({
      description: 'SP+ rating data',
      operationId: 'getSPRatings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSPRatingSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SP+ ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1970'),
        'team?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ratings/sp/conferences',
    describeRoute({
      description: 'Get average SP+ historical rating data by conference',
      operationId: 'getConferenceSPRatings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(ConferenceSPRatingSchema).array()) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SP+ ratings by conference',
      tags: ['ratings'],
    }),
    validator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1970'),
        'conference?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ratings/srs',
    describeRoute({
      description: 'SRS rating data (requires either a year or team specified)',
      operationId: 'getSRSRatings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TeamSRSRatingSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SRS ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      type({
        'year?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1897'),
        'team?': 'string',
        'conference?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
