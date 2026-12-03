import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  HeroDurationsResponseSchema,
  HeroItemPopularityResponseSchema,
  HeroMatchupsResponseSchema,
  HeroObjectResponseSchema,
  MatchObjectResponseSchema,
  HeroPlayersResponseSchema,
} from '../components'

export const heroesHandler = new Hono()
  .get(
    '/heroes',
    describeRoute({
      operationId: 'get_heroes',
      summary: 'GET /heroes',
      description: 'Get hero data',
      tags: ['heroes'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(type(HeroObjectResponseSchema).array()),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/heroes/:hero_id/matches',
    describeRoute({
      operationId: 'get_heroes_by_hero_id_select_matches',
      summary: 'GET /heroes/{hero_id}/matches',
      description: 'Get recent matches with a hero',
      tags: ['heroes'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(type(MatchObjectResponseSchema).array()),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        hero_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/heroes/:hero_id/matchups',
    describeRoute({
      operationId: 'get_heroes_by_hero_id_select_matchups',
      summary: 'GET /heroes/{hero_id}/matchups',
      description: 'Get results against other heroes for a hero',
      tags: ['heroes'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(type(HeroMatchupsResponseSchema).array()),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        hero_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/heroes/:hero_id/durations',
    describeRoute({
      operationId: 'get_heroes_by_hero_id_select_durations',
      summary: 'GET /heroes/{hero_id}/durations',
      description: 'Get hero performance over a range of match durations',
      tags: ['heroes'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(type(HeroDurationsResponseSchema).array()),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        hero_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/heroes/:hero_id/players',
    describeRoute({
      operationId: 'get_heroes_by_hero_id_select_players',
      summary: 'GET /heroes/{hero_id}/players',
      description: 'Get players who have played this hero',
      tags: ['heroes'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(type(HeroPlayersResponseSchema).array()),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        hero_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/heroes/:hero_id/itemPopularity',
    describeRoute({
      operationId: 'get_heroes_by_hero_id_select_item_popularity',
      summary: 'GET /heroes/{hero_id}/itemPopularity',
      description:
        'Get item popularity of hero categoried by start, early, mid and late game, analyzed from professional games',
      tags: ['heroes'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(HeroItemPopularityResponseSchema),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        hero_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
