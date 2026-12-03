import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../components'

export const playHandler = new Hono()
  .get(
    '/play/stat/types',
    describeRoute({
      description: 'Type of play stats',
      operationId: 'getPlayStatTypes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayStatTypeSchema)) } },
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
          content: { 'application/json': { schema: resolver(v.array(PlayStatSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Play stats by play',
      tags: ['plays'],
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
          gameId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          athleteId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          statTypeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          seasonType: v.string(),
          conference: v.string(),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(PlayTypeSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Play types',
      tags: ['plays'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
