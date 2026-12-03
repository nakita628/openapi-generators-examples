import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(PositionGroupRecruitingRatingSchema)) },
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
      v.partial(
        v.object({
          startYear: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2000),
          ),
          endYear: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2000),
          ),
          team: v.string(),
          conference: v.string(),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(RecruitSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player recruiting ratings and rankings',
      tags: ['recruiting'],
    }),
    validator(
      'query',
      v.object({
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2000),
          ),
        ),
        classification: v.optional(v.string(), 'HighSchool'),
        position: v.optional(v.string()),
        state: v.optional(v.string()),
        team: v.optional(v.string()),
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
          content: { 'application/json': { schema: resolver(v.array(TeamRecruitingRankSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team recruiting rankings and ratings',
      tags: ['recruiting'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2000),
          ),
          team: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
