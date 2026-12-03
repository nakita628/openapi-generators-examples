import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PlayerSearchResultSchema,
  PlayerUsageSchema,
  PortalPlayerSchema,
  ReturningProductionSchema,
} from '../components'

export const playerHandler = new Hono()
  .get(
    '/player/portal',
    describeRoute({
      description: 'Transfer portal by season',
      operationId: 'getTransferPortal',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PortalPlayerSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Transfer portal by season',
      tags: ['players'],
    }),
    validator(
      'query',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/player/returning',
    describeRoute({
      description: 'Returning production metrics',
      operationId: 'getReturningProduction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ReturningProductionSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team returning production metrics',
      tags: ['players'],
    }),
    validator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2014),
          )
          .exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/player/search',
    describeRoute({
      description: 'Search for players',
      operationId: 'playerSearch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayerSearchResultSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Search for player information',
      tags: ['players'],
    }),
    validator(
      'query',
      z.object({
        searchTerm: z.string(),
        position: z.string().exactOptional(),
        team: z.string().exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2001),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/player/usage',
    describeRoute({
      description: 'Player usage metrics by season',
      operationId: 'getPlayerUsage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlayerUsageSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player usage metrics broken down by season',
      tags: ['players'],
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
          .default(2022),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        position: z.string().exactOptional(),
        playerId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        excludeGarbageTime: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
