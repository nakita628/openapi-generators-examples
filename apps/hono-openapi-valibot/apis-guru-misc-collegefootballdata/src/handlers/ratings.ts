import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConferenceSPRatingSchema,
  TeamEloRatingSchema,
  TeamSPRatingSchema,
  TeamSRSRatingSchema,
} from '../components'

export const ratingsHandler = new Hono()
  .get(
    '/ratings/elo',
    describeRoute({
      description: 'Elo rating data',
      operationId: 'getEloRatings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TeamEloRatingSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical Elo ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          week: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          team: v.string(),
          conference: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ratings/sp',
    describeRoute({
      description: 'SP+ rating data',
      operationId: 'getSPRatings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TeamSPRatingSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SP+ ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1970 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1970),
          ),
          team: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ratings/sp/conferences',
    describeRoute({
      description: 'Get average SP+ historical rating data by conference',
      operationId: 'getConferenceSPRatings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ConferenceSPRatingSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SP+ ratings by conference',
      tags: ['ratings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1970 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1970),
          ),
          conference: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ratings/srs',
    describeRoute({
      description: 'SRS rating data (requires either a year or team specified)',
      operationId: 'getSRSRatings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TeamSRSRatingSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SRS ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1897 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1897),
          ),
          team: v.string(),
          conference: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
