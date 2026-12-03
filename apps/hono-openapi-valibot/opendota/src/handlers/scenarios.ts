import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.array(ScenarioItemTimingsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          item: v.string(),
          hero_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
              schema: resolver(v.array(ScenarioLaneRolesResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          lane_role: v.string(),
          hero_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
              schema: resolver(v.array(ScenarioMiscResponseSchema)),
            },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ scenario: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
