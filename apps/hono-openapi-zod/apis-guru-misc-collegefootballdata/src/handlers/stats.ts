import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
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
          content: { 'application/json': { schema: resolver(z.array(AdvancedGameStatSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Advanced team metrics by game',
      tags: ['stats'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        opponent: z.string().exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
        seasonType: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(PlayerSeasonStatSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player stats by season',
      tags: ['players'],
    }),
    validator(
      'query',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        startWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        endWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        seasonType: z.string().exactOptional(),
        category: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(TeamSeasonStatSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team statistics by season',
      tags: ['stats'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        startWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        endWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(AdvancedSeasonStatSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Advanced team metrics by season',
      tags: ['stats'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
        startWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        endWeek: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
