import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../components'

export const draftHandler = new Hono()
  .get(
    '/draft/picks',
    describeRoute({
      description: 'List of NFL Draft picks',
      operationId: 'getDraftPicks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DraftPickSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL Draft picks',
      tags: ['draft'],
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
          nflTeam: v.string(),
          college: v.string(),
          conference: v.string(),
          position: v.string(),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(DraftPositionSchema)) } },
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
          content: { 'application/json': { schema: resolver(v.array(DraftTeamSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL teams',
      tags: ['draft'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
