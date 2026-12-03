import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(PortalPlayerSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Transfer portal by season',
      tags: ['players'],
    }),
    validator(
      'query',
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(v.array(ReturningProductionSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team returning production metrics',
      tags: ['players'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2014 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2014),
          ),
          team: v.string(),
          conference: v.string(),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(PlayerSearchResultSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Search for player information',
      tags: ['players'],
    }),
    validator(
      'query',
      v.object({
        searchTerm: v.string(),
        position: v.optional(v.string()),
        team: v.optional(v.string()),
        year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2001 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2001),
          ),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(PlayerUsageSchema)) } },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player usage metrics broken down by season',
      tags: ['players'],
    }),
    validator(
      'query',
      v.object({
        year: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 2013 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(2013),
            ),
            '2022',
          ),
          v.metadata({ default: 2022 }),
        ),
        team: v.optional(v.string()),
        conference: v.optional(v.string()),
        position: v.optional(v.string()),
        playerId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        excludeGarbageTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
