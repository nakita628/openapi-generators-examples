import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../components'

export const draftHandler = new Hono()
  .get(
    '/draft/picks',
    describeRoute({
      description: 'List of NFL Draft picks',
      operationId: 'getDraftPicks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DraftPickSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL Draft picks',
      tags: ['draft'],
    }),
    validator(
      'query',
      type({
        'year?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'nflTeam?': 'string',
        'college?': 'string',
        'conference?': 'string',
        'position?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft/positions',
    describeRoute({
      description: 'List of NFL positions',
      operationId: 'getNFLPositions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DraftPositionSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL positions',
      tags: ['draft'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft/teams',
    describeRoute({
      description: 'List of NFL teams',
      operationId: 'getNFLTeams',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DraftTeamSchema).array()) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL teams',
      tags: ['draft'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
