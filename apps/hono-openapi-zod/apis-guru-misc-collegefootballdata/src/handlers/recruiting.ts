import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PositionGroupRecruitingRatingSchema,
  RecruitSchema,
  TeamRecruitingRankSchema,
} from '../components'

export const recruitingHandler = new Hono()
  .get(
    '/recruiting/groups',
    describeRoute({
      description: 'Gets a list of aggregated statistics by team and position grouping',
      operationId: 'getRecruitingGroups',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PositionGroupRecruitingRatingSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Recruit position group ratings',
      tags: ['recruiting'],
    }),
    validator(
      'query',
      z.object({
        startYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        endYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recruiting/players',
    describeRoute({
      description:
        'Get player recruiting rankings and data. Requires either a year or team to be specified.',
      operationId: 'getRecruitingPlayers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(RecruitSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player recruiting ratings and rankings',
      tags: ['recruiting'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        classification: z.string().default('HighSchool').exactOptional(),
        position: z.string().exactOptional(),
        state: z.string().exactOptional(),
        team: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recruiting/teams',
    describeRoute({
      description: 'Team recruiting rankings',
      operationId: 'getRecruitingTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TeamRecruitingRankSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team recruiting rankings and ratings',
      tags: ['recruiting'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2000),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
