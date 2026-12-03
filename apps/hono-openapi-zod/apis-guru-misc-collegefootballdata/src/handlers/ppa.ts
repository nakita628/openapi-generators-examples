import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(GamePPASchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team Predicated Points Added (PPA/EPA) by game',
      tags: ['metrics'],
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
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(PlayerGamePPASchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player Predicated Points Added (PPA/EPA) broken down by game',
      tags: ['metrics'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2013),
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
        position: z.string().exactOptional(),
        playerId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        threshold: z.string().exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(PlayerSeasonPPASchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player Predicated Points Added (PPA/EPA) broken down by season',
      tags: ['metrics'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2013),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        position: z.string().exactOptional(),
        playerId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        threshold: z.string().exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.array(PredictedPointsSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Predicted Points (i.e. Expected Points or EP)',
      tags: ['metrics'],
    }),
    validator(
      'query',
      z.object({
        down: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(4),
        ),
        distance: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(99),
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
          content: { 'application/json': { schema: resolver(z.array(TeamPPASchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Predicted Points Added (PPA/EPA) data by team',
      tags: ['metrics'],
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
        excludeGarbageTime: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
