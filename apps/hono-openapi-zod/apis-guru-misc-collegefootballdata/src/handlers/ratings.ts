import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(TeamEloRatingSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical Elo ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        week: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.array(TeamSPRatingSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SP+ ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1970),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.array(ConferenceSPRatingSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SP+ ratings by conference',
      tags: ['ratings'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1970),
          )
          .exactOptional(),
        conference: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.array(TeamSRSRatingSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SRS ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1897),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
