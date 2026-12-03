import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../components'

export const playHandler = new Hono()
  .get(
    '/play/stat/types',
    describeRoute({
      description: 'Type of play stats',
      operationId: 'getPlayStatTypes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayStatTypeSchema)) } },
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
          content: { 'application/json': { schema: resolver(z.array(PlayStatSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Play stats by play',
      tags: ['plays'],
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
        gameId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        athleteId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        statTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        seasonType: z.string().exactOptional(),
        conference: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(PlayTypeSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Play types',
      tags: ['plays'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
