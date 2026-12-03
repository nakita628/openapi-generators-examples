import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(GameSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Games and results',
      tags: ['games'],
    }),
    validator(
      'query',
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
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
        seasonType: v.optional(v.string(), 'regular'),
        team: v.optional(v.string()),
        home: v.optional(v.string()),
        away: v.optional(v.string()),
        conference: v.optional(v.string()),
        division: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(GameMediaSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Game media information and schedules',
      tags: ['games'],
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
        seasonType: v.optional(v.string()),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        mediaType: v.optional(v.string()),
        classification: v.optional(v.string()),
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
          content: { 'application/json': { schema: resolver(v.array(PlayerGameSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player game stats',
      tags: ['games'],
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
        seasonType: v.optional(v.string(), 'regular'),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        category: v.optional(v.string()),
        gameId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(TeamGameSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team game stats',
      tags: ['games'],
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
        seasonType: v.optional(v.string(), 'regular'),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        gameId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        classification: v.optional(v.string()),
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
          content: { 'application/json': { schema: resolver(v.array(GameWeatherSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Game weather information (Patreon only)',
      tags: ['games'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          gameId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
          seasonType: v.string(),
          team: v.string(),
          conference: v.string(),
          classification: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
