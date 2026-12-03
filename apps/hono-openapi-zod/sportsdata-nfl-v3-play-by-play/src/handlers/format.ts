import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PlayByPlaySchema } from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:season/:week/:hometeam',
    describeRoute({
      operationId: 'PlayByPlay',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayByPlaySchema) } },
          description: '',
        },
      },
      summary: 'Play By Play',
    }),
    validator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        hometeam: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:season/:week/:minutes',
    describeRoute({
      operationId: 'PlayByPlayDelta',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayByPlaySchema)) } },
          description: '',
        },
      },
      summary: 'Play By Play Delta',
    }),
    validator(
      'param',
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        minutes: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/SimulatedPlayByPlay/:numberofplays',
    describeRoute({
      description:
        'Gets simulated live play-by-play of NFL games, covering the Conference Championship games on January 21, 2018.',
      operationId: 'PlayByPlaySimulation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayByPlaySchema)) } },
          description: '',
        },
      },
      summary: 'Play By Play Simulation',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['XML', 'JSON']).default('XML'), numberofplays: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
