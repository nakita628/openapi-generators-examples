import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../components'

export const draftHandler = new Hono()
  .get(
    '/draft/picks',
    describeRoute({
      description: 'List of NFL Draft picks',
      operationId: 'getDraftPicks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DraftPickSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL Draft picks',
      tags: ['draft'],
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
        nflTeam: z.string().exactOptional(),
        college: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        position: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(DraftPositionSchema)) } },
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
          content: { 'application/json': { schema: resolver(z.array(DraftTeamSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL teams',
      tags: ['draft'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
