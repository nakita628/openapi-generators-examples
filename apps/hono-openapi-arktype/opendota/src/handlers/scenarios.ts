import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type(ScenarioItemTimingsResponseSchema).array()),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'item?': 'string',
        'hero_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
              schema: resolver(type(ScenarioLaneRolesResponseSchema).array()),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'lane_role?': 'string',
        'hero_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
              schema: resolver(type(ScenarioMiscResponseSchema).array()),
            },
          },
        },
      },
    }),
    validator('query', type({ 'scenario?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
