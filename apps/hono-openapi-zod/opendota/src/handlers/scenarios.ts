import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ScenarioItemTimingsResponseSchema,
  ScenarioLaneRolesResponseSchema,
  ScenarioMiscResponseSchema,
} from '../components'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/itemTimings',
    describeRoute({
      operationId: 'get_scenarios_item_timings',
      summary: 'GET /scenarios/itemTimings',
      description:
        'Win rates for certain item timings on a hero for items that cost at least 1400 gold',
      tags: ['scenarios'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(z.array(ScenarioItemTimingsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        item: z.string().exactOptional(),
        hero_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scenarios/laneRoles',
    describeRoute({
      operationId: 'get_scenarios_lane_roles',
      summary: 'GET /scenarios/laneRoles',
      description: 'Win rates for heroes in certain lane roles',
      tags: ['scenarios'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(z.array(ScenarioLaneRolesResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        lane_role: z.string().exactOptional(),
        hero_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scenarios/misc',
    describeRoute({
      operationId: 'get_scenarios_misc',
      summary: 'GET /scenarios/misc',
      description: 'Miscellaneous team scenarios',
      tags: ['scenarios'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(z.array(ScenarioMiscResponseSchema)),
            },
          },
        },
      },
    }),
    validator('query', z.object({ scenario: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
