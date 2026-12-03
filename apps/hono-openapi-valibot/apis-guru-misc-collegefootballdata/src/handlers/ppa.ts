import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(GamePPASchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team Predicated Points Added (PPA/EPA) by game',
      tags: ['metrics'],
    }),
    validator(
      'query',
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
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        excludeGarbageTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        seasonType: v.optional(v.string(), 'regular'),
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
          content: { 'application/json': { schema: resolver(v.array(PlayerGamePPASchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player Predicated Points Added (PPA/EPA) broken down by game',
      tags: ['metrics'],
    }),
    validator(
      'query',
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2013 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2013),
          ),
        ),
        week: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(16),
          ),
        ),
        team: v.optional(v.string()),
        position: v.optional(v.string()),
        playerId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        threshold: v.optional(v.string()),
        excludeGarbageTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        seasonType: v.optional(v.string(), 'regular'),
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
          content: { 'application/json': { schema: resolver(v.array(PlayerSeasonPPASchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player Predicated Points Added (PPA/EPA) broken down by season',
      tags: ['metrics'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2013 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2013),
          ),
          team: v.string(),
          conference: v.string(),
          position: v.string(),
          playerId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          threshold: v.string(),
          excludeGarbageTime: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(PredictedPointsSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Predicted Points (i.e. Expected Points or EP)',
      tags: ['metrics'],
    }),
    validator(
      'query',
      v.object({
        down: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(4),
        ),
        distance: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(99),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(TeamPPASchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Predicted Points Added (PPA/EPA) data by team',
      tags: ['metrics'],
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
          excludeGarbageTime: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
