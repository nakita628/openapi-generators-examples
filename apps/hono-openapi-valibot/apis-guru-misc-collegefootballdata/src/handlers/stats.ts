import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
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
          content: { 'application/json': { schema: resolver(v.array(AdvancedGameStatSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Advanced team metrics by game',
      tags: ['stats'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2001 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2001),
          ),
          week: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
          team: v.string(),
          opponent: v.string(),
          excludeGarbageTime: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          seasonType: v.string(),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(PlayerSeasonStatSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player stats by season',
      tags: ['players'],
    }),
    validator(
      'query',
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        startWeek: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        endWeek: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        seasonType: v.optional(v.string()),
        category: v.optional(v.string()),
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
          content: { 'application/json': { schema: resolver(v.array(TeamSeasonStatSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team statistics by season',
      tags: ['stats'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2001 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2001),
          ),
          team: v.string(),
          conference: v.string(),
          startWeek: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
          endWeek: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(AdvancedSeasonStatSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Advanced team metrics by season',
      tags: ['stats'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2001 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2001),
          ),
          team: v.string(),
          excludeGarbageTime: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          startWeek: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
          endWeek: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
