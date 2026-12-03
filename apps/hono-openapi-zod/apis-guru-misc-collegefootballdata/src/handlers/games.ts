import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(GameSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Games and results',
      tags: ['games'],
    }),
    validator(
      'query',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        home: z.string().exactOptional(),
        away: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        division: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(GameMediaSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Game media information and schedules',
      tags: ['games'],
    }),
    validator(
      'query',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        mediaType: z.string().exactOptional(),
        classification: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(PlayerGameSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player game stats',
      tags: ['games'],
    }),
    validator(
      'query',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        category: z.string().exactOptional(),
        gameId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(TeamGameSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team game stats',
      tags: ['games'],
    }),
    validator(
      'query',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        ),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(16),
          )
          .exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        gameId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        classification: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(GameWeatherSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Game weather information (Patreon only)',
      tags: ['games'],
    }),
    validator(
      'query',
      z.object({
        gameId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        seasonType: z.string().exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        classification: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
