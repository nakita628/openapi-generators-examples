import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.array(HeroObjectResponseSchema)),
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
              schema: resolver(v.array(MatchObjectResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        hero_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
              schema: resolver(v.array(HeroMatchupsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        hero_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
              schema: resolver(v.array(HeroDurationsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        hero_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
              schema: resolver(v.array(HeroPlayersResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        hero_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        hero_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
